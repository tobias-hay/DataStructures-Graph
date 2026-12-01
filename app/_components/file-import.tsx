"use client";

import { clsx, cn } from "cn";
import {
	FileCheck,
	FileClock,
	FileExclamationPoint,
	FilePlus,
	FileUp,
} from "lucide-react";
import type React from "react";
import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import {
	Algorithm,
	type Edges,
	type Nodes,
	type Paths,
	UploadState,
} from "@/types/file";

const variants = {
	default: {
		headText: "Import Graph File",
		subText: "Drag and drop a file, or click here to upload",
		icon: FilePlus,
	},
	hovering: {
		headText: "Import Graph File",
		subText: "Drop the file to load the graph data",
		icon: FileUp,
	},
	processing: {
		headText: "Importing Graph File",
		subText: "Processing the uploaded graph data...",
		icon: FileClock,
	},
	success: {
		headText: "Successfully Loaded Graph",
		subText: "The graph has successfully been loaded from the file",
		icon: FileCheck,
	},
	error: {
		headText: "Error Loading Graph",
		subText: "There was an unknown error loading the graph from the file",
		icon: FileExclamationPoint,
	},
};

type DragEvent = React.DragEvent<HTMLLabelElement>;

type FileImportFlowProps = {
	setNodes: Dispatch<SetStateAction<Nodes>>;
	setEdges: Dispatch<SetStateAction<Edges>>;
	setPaths: Dispatch<SetStateAction<Paths>>;
};

export default function FileImportFlow({
	setNodes,
	setEdges,
	setPaths,
}: FileImportFlowProps) {
	const [state, setState] = useState<UploadState>(UploadState.DEFAULT);
	const [headText, setHeadText] = useState(variants[state].headText);
	const [innerText, setInnerText] = useState(variants[state].subText);
	const [Icon, setIcon] = useState<
		React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement>>
	>(variants[state].icon);
	const [inputError, setInputError] = useState("");

	useEffect(() => {
		setHeadText(variants[state].headText);
		setInnerText(variants[state].subText);
		setIcon(variants[state].icon);
	}, [state]);

	function onDragOver(e: DragEvent) {
		e.preventDefault();
		e.dataTransfer.dropEffect = "copy";
	}

	function onDragEnter(e: DragEvent) {
		e.preventDefault();
		setState(UploadState.HOVERING);
		setInputError("");
	}

	function onDragLeave(e: DragEvent) {
		e.preventDefault();
		setState(UploadState.DEFAULT);
	}

	function onFileDrop(e: DragEvent) {
		e.preventDefault();
		setState(UploadState.PROCESSING);

		const files = e.dataTransfer.files;
		const input = document.getElementById(
			"graph-import-input",
		) as HTMLInputElement;

		input.files = files;
		input.dispatchEvent(new Event("change", { bubbles: true }));
	}

	function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
		setInputError("");
		const reader = new FileReader();
		const files = e.target.files;

		if (files) {
			if (files.length !== 1) {
				errorFileInput("Select only a single file to import a graph from");
				return;
			}

			if (
				files[0].type !== "text/plain" &&
				!files[0].name.toLowerCase().endsWith(".dat")
			) {
				errorFileInput(`File type (${files[0].type}) was not recognized`);
				return;
			}

			reader.onload = (e) => {
				const graphData = e.target?.result as string;

				console.log(graphData);

				try {
					const lines = graphData.split("\n");

					if (lines.length <= 2) {
						errorFileInput("No lines of config in the graph config file");
						return;
					}

					// Parse Nodes
					parseNodes(lines);

					// Parse graph edges
					parseEdges(lines);

					// Parse graph paths
					parsePaths(lines);

					setState(UploadState.SUCCESS);

					return;
				} catch (error) {
					errorFileInput();
					console.error(error);
					return;
				}
			};

			reader.onerror = (e) => {
				errorFileInput();
				console.error(e);
				return;
			};

			reader.readAsText(files[0]);
		} else {
			errorFileInput("No files selected");
			return;
		}
	}

	function errorFileInput(description?: string) {
		setState(UploadState.ERROR);
		if (description) setInputError(description);
	}

	function parseNodes(lines: Array<string>) {
		// biome-ignore lint/style/noNonNullAssertion: Array has at least one elm at this point
		const rawNodeLineCount = lines.shift()!;
		const nodeLineCount = parseInt(rawNodeLineCount, 10);

		if (Number.isNaN(nodeLineCount)) {
			errorFileInput("File parse error: unknown number of node input lines");
			return;
		}

		for (let i = 0; i < nodeLineCount; i++) {
			const rawNodeLine = lines.shift();

			if (rawNodeLine === undefined) {
				errorFileInput(
					`File parse error: less lines of node info found then claimed (${nodeLineCount - i} claimed left)`,
				);
				return;
			}

			const splitLine = rawNodeLine.split(",");
			if (splitLine.length !== 5) {
				errorFileInput(
					"File parse error: node data line has incorrect number of data fields",
				);
				return;
			}

			const rawNodeId = splitLine.shift();
			const rawLat = splitLine.shift();
			const rawLong = splitLine.shift();
			const rawWeight = splitLine.shift();
			const label = splitLine.shift();

			if (
				rawNodeId === undefined ||
				rawLat === undefined ||
				rawLong === undefined ||
				rawWeight === undefined ||
				label === undefined
			) {
				errorFileInput("File parse error: unable to parse all expected parts");
				return;
			}

			const nodeId = parseInt(rawNodeId, 10);
			const lat = parseFloat(rawLat);
			const long = parseFloat(rawLong);
			const weight = parseFloat(rawWeight);

			if (
				Number.isNaN(nodeId) ||
				Number.isNaN(lat) ||
				Number.isNaN(long) ||
				Number.isNaN(weight)
			) {
				errorFileInput("File parse error: unable to parse number based value");
				return;
			}

			setNodes((n) => {
				n.push({
					id: nodeId,
					lat,
					long,
					weight,
					description: label.replace("\r", ""),
				});

				return n;
			});
		}
	}

	function parseEdges(lines: Array<string>) {
		// biome-ignore lint/style/noNonNullAssertion: Array has at least one elm at this point
		const rawEdgeLineCount = lines.shift()!;
		const edgeLineCount = parseInt(rawEdgeLineCount, 10);

		if (Number.isNaN(edgeLineCount)) {
			errorFileInput("File parse error: unknown number of edge input lines");
			return;
		}

		for (let i = 0; i < edgeLineCount; i++) {
			const rawEdgeLine = lines.shift();

			if (rawEdgeLine === undefined) {
				errorFileInput(
					`File parse error: less lines of edge info found then claimed (${edgeLineCount - i} claimed left)`,
				);
				return;
			}

			const splitLine = rawEdgeLine.split(" ");
			if (splitLine.length !== 3) {
				errorFileInput(
					"File parse error: edge data line has incorrect number of data fields",
				);
				return;
			}

			const rawStNodeId = splitLine.shift();
			const rawEnNodeId = splitLine.shift();
			const rawDir = splitLine.shift();

			if (
				rawStNodeId === undefined ||
				rawEnNodeId === undefined ||
				rawDir === undefined
			) {
				errorFileInput("File parse error: unable to parse all expected parts");
				return;
			}

			const stNodeId = parseInt(rawStNodeId, 10);
			const enNodeId = parseInt(rawEnNodeId, 10);
			const dir = parseInt(rawDir.replace("\r", ""), 10);

			if (
				Number.isNaN(stNodeId) ||
				Number.isNaN(enNodeId) ||
				Number.isNaN(dir)
			) {
				errorFileInput("File parse error: unable to parse number based values");
				return;
			}

			setEdges((e) => {
				e.push({
					stNodeId,
					enNodeId,
					biDir: dir === 2,
				});

				console.log(e);
				return e;
			});
		}
	}

	function parsePaths(lines: Array<string>) {
		// biome-ignore lint/style/noNonNullAssertion: Array has at least one elm at this point
		const rawPathLineCount = lines.shift()!;
		const pathLineCount = parseInt(rawPathLineCount, 10);

		if (Number.isNaN(pathLineCount)) {
			errorFileInput("File parse error: unknown number of path input lines");
			return;
		}

		for (let i = 0; i < pathLineCount; i++) {
			const rawPathLine = lines.shift();

			if (rawPathLine === undefined) {
				errorFileInput(
					`File parse error: less lines of path info found then claimed (${pathLineCount - i} claimed left)`,
				);
				return;
			}

			const splitLine = rawPathLine.split(" ");
			if (splitLine.length !== 2) {
				errorFileInput(
					"File parse error: path data line has incorrect number of data fields",
				);
				return;
			}

			const rawStNodeId = splitLine.shift();
			const rawEnNodeId = splitLine.shift();

			if (rawStNodeId === undefined || rawEnNodeId === undefined) {
				errorFileInput("File parse error: unable to parse all expected parts");
				return;
			}

			const stNodeId = parseInt(rawStNodeId, 10);
			const enNodeId = parseInt(rawEnNodeId.replace("\r", ""), 10);

			if (Number.isNaN(stNodeId) || Number.isNaN(enNodeId)) {
				errorFileInput("File parse error: unable to parse number based values");
				return;
			}

			setPaths((e) => {
				e.push({
					stNodeId,
					enNodeId,
					algo: Algorithm.DIJKSTRA,
				});

				console.log(e);
				return e;
			});
		}
	}

	return (
		<div className="flex flex-col items-start w-1/2 gap-2">
			<h2 className="text-lg">Import Graph By File</h2>
			<label
				htmlFor="graph-import-input"
				className={cn(
					clsx(
						"w-full h-64 rounded-md border border-border border-dashed flex flex-col items-center gap-2 justify-center cursor-pointer",
						{
							"text-success border-success": state === UploadState.SUCCESS,
							"text-primary border-primary":
								state === UploadState.HOVERING ||
								state === UploadState.PROCESSING,
							"text-destructive border-destructive":
								state === UploadState.ERROR,
						},
					),
				)}
				onDragOver={onDragOver}
				onDragEnter={onDragEnter}
				onDragLeave={onDragLeave}
				onDrop={onFileDrop}
			>
				<Icon className="size-8" />
				<p className="text-lg">{headText}</p>
				<p className="text-muted-foreground">{innerText}</p>
			</label>
			<input
				id="graph-import-input"
				type="file"
				max={1}
				className="hidden"
				onChange={onFileChange}
			/>
			<p className="text-sm text-destructive">{inputError}</p>
		</div>
	);
}

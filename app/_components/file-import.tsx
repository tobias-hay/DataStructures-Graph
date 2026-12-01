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
import { useEffect, useState } from "react";
import { UploadState } from "@/types/file";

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

export default function FileImportFlow() {
	const [state, setState] = useState<UploadState>(UploadState.DEFAULT);
	const [headText, setHeadText] = useState(variants[state].headText);
	const [innerText, setInnerText] = useState(variants[state].subText);
	const [Icon, setIcon] = useState<
		React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement>>
	>(variants[state].icon);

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

	return (
		<div className="flex flex-col items-start w-1/2 gap-2">
			<h2 className="text-lg">Import Graph By File</h2>
			<label
				htmlFor="graph-import-input"
				className={cn(
					clsx(
						"w-full h-64 rounded-md border border-border border-dashed flex flex-col items-center gap-2 justify-center",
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
				accept="text/plain"
				max={1}
				className="hidden"
			/>
		</div>
	);
}

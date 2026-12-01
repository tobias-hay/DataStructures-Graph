"use client";

import { FilePlusIcon } from "@phosphor-icons/react";

export default function FileImportFlow() {
	return (
		<div className="flex flex-col items-start w-1/3 gap-2">
			<h2 className="text-lg">Import Graph By File</h2>
			<label
				htmlFor="graph-import-input"
				className="w-full h-64 rounded-md border border-border border-dashed flex flex-col items-center gap-2 justify-center"
			>
				<FilePlusIcon className="size-8" />
				<p className="text-lg">Import Graph File</p>
				<p className="text-muted-foreground">
					Drag and drop a file, or click here
				</p>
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

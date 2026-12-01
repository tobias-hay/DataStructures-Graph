"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Edges, Nodes, Paths } from "@/types/file";
import FileImportFlow from "./file-import";
import ManualAddFlow from "./manual-add";

export default function ClientPage() {
	const [nodes, setNodes] = useState<Nodes>([]);
	const [edges, setEdges] = useState<Edges>([]);
	const [paths, setPaths] = useState<Paths>([]);

	return (
		<>
			<FileImportFlow
				setNodes={setNodes}
				setEdges={setEdges}
				setPaths={setPaths}
			/>
			<Separator />
			<ManualAddFlow />
			<Separator />
			<Button>Show Traversals</Button>
		</>
	);
}

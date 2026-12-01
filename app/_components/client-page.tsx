"use client";

import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import type { Edges, Nodes } from "@/types/file";
import FileImportFlow from "./file-import";
import ManualAddFlow from "./manual-add";

export default function ClientPage() {
	const [nodes, setNodes] = useState<Nodes>([]);
	const [edges, setEdges] = useState<Edges>([]);

	return (
		<>
			<FileImportFlow setNodes={setNodes} setEdges={setEdges} />
			<Separator />
			<ManualAddFlow />
		</>
	);
}

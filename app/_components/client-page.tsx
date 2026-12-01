"use client";

import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import type { Nodes } from "@/types/file";
import FileImportFlow from "./file-import";
import ManualAddFlow from "./manual-add";

export default function ClientPage() {
	const [nodes, setNodes] = useState<Nodes>([]);

	useEffect(() => {
		console.log(nodes);
	}, [nodes]);

	return (
		<>
			<FileImportFlow setNodes={setNodes} />
			<Separator />
			<ManualAddFlow />
		</>
	);
}

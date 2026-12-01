"use client";

import { Separator } from "@/components/ui/separator";
import FileImportFlow from "./file-import";
import ManualAddFlow from "./manual-add";

export default function ClientPage() {
	return (
		<>
			<FileImportFlow />
			<Separator />
			<ManualAddFlow />
		</>
	);
}

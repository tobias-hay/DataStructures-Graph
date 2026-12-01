"use client";

import { clsx } from "cn";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger } from "@/components/ui/select";

export default function ManualAddFlow() {
	const [open, setOpen] = useState(false);

	return (
		<Collapsible
			className="w-full max-w-2xl"
			open={open}
			onOpenChange={setOpen}
		>
			<CollapsibleTrigger className="flex flex-row justify-between items-center text-left w-full max-w-2xl">
				<div className="flex flex-col gap-2 w-max">
					<h2 className="text-lg">Manual Import</h2>
					<p className="text-sm">
						If you don't have a file to import from, use the below form
					</p>
				</div>
				<ChevronDown
					className={clsx("transition-all duration-150", {
						"rotate-180": open,
					})}
				/>
			</CollapsibleTrigger>
			<CollapsibleContent className="mt-4">
				<div className="flex flex-col items-start gap-4">
					<div className="flex flex-col gap-2">
						<h3 className="tex-lg">Nodes</h3>
						<p className="text-sm">The Nodes of your graph</p>
						<table>
							<thead>
								<tr>
									<th>Latitude (X)</th>
									<th>Longitude (Y)</th>
									<th>Weight</th>
									<th>Description</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>
										<Input />
									</td>
									<td>
										<Input />
									</td>
									<td>
										<Input />
									</td>
									<td>
										<Input />
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<div className="flex flex-col gap-2 w-full">
						<h3 className="tex-lg">Edge</h3>
						<p className="text-sm">Connect your nodes with edges</p>

						<table className="w-full">
							<thead>
								<tr>
									<th>Start</th>
									<th>End</th>
									<th>Directionality</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>
										<Select>
											<SelectTrigger className="w-full">
												Start Node
											</SelectTrigger>
										</Select>
									</td>
									<td>
										<Select>
											<SelectTrigger className="w-full">End Node</SelectTrigger>
										</Select>
									</td>
									<td className="text-center">
										<Checkbox />
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<div className="flex flex-col gap-2 w-full">
						<h3 className="tex-lg">Traversals</h3>
						<p className="text-sm">Select some node traverse between</p>

						<table className="w-full">
							<thead>
								<tr>
									<th>Start</th>
									<th>End</th>
									<th>Algorithm</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>
										<Select>
											<SelectTrigger className="w-full">
												Start Node
											</SelectTrigger>
										</Select>
									</td>
									<td>
										<Select>
											<SelectTrigger className="w-full">End Node</SelectTrigger>
										</Select>
									</td>
									<td className="text-center">
										<Select>
											<SelectTrigger className="w-full">Algo</SelectTrigger>
										</Select>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</CollapsibleContent>
		</Collapsible>
	);
}

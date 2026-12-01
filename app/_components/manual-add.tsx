"use client";

import { type Dispatch, type SetStateAction, useEffect, useState } from "react";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import type { Nodes, Paths } from "@/types/file";

type ManualAddFlowProps = {
	nodes: Nodes;
	paths: Paths;
	setPaths: Dispatch<SetStateAction<Paths>>;
};

export default function ManualAddFlow({
	nodes,
	paths,
	setPaths,
}: ManualAddFlowProps) {
	const [pa, setPa] = useState(paths);

	useEffect(() => {
		setPa(paths);
	}, [paths]);

	return (
		<div className="flex flex-col gap-4 items-start w-full max-w-2xl">
			<div className="flex flex-col gap-2 w-max">
				<h2 className="text-lg">Manual Import</h2>
				<p className="text-sm">
					If you don't have a file to import from, use the below form
				</p>
			</div>

			<div className="flex flex-col items-start gap-4">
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
							{pa.map((p, idx) => (
								<tr key={`${p.algo}-${p.stNodeId}-${p.enNodeId}`}>
									<td>
										<Select value={p.stNodeId}>
											<SelectTrigger className="w-full">
												<SelectValue placeholder="Start Node" />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													{nodes.map((n) => (
														<SelectItem
															key={`st-${n.id}-${
																// biome-ignore lint/suspicious/noArrayIndexKey: it fine
																idx
															}`}
															value={n.id}
														>
															{n.id}
														</SelectItem>
													))}
												</SelectGroup>
											</SelectContent>
										</Select>
									</td>
									<td>
										<Select value={p.enNodeId}>
											<SelectTrigger className="w-full">
												<SelectValue placeholder="End Node" />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													{nodes.map((n) => (
														<SelectItem
															key={`en-${n.id}-${
																// biome-ignore lint/suspicious/noArrayIndexKey: it fine
																idx
															}`}
															value={n.id}
														>
															{n.id}
														</SelectItem>
													))}
												</SelectGroup>
											</SelectContent>
										</Select>
									</td>
									<td className="text-center">
										<Select
											value={p.algo}
											items={[
												{ label: "Dijkstra", value: 0 },
												{ label: "A*", value: 1 },
											]}
										>
											<SelectTrigger className="w-full">
												<SelectValue placeholder="Algo" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value={0}>Dijkstra</SelectItem>
												<SelectItem value={1}>A*</SelectItem>
											</SelectContent>
										</Select>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}

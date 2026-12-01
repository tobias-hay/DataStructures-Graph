"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger } from "@/components/ui/select";

export default function ManualAddFlow() {
	return (
		<div className="flex flex-col items-start gap-4">
			<div className="flex flex-col gap-2">
				<h2 className="text-lg">Manual Import</h2>
				<p className="text-sm">
					If you don't have a file to import from, use the below form
				</p>
			</div>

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
									<SelectTrigger className="w-full">Start Node</SelectTrigger>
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
									<SelectTrigger className="w-full">Start Node</SelectTrigger>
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
	);
}

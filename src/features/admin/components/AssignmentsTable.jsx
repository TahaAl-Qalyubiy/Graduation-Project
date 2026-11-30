import StatusBadge from "./StatusBadge";
import TableToolbar from "./TableToolbar";
import { ArrowDownIcon } from "./icons";

export default function AssignmentsTable({ assignments = [] }) {
	return (
		<div className="border border-(--border) bg-(--surface)">
			<TableToolbar />

			<div className="overflow-x-auto">
				<table className="w-full min-w-170 border-collapse text-left text-sm">
					<thead>
						<tr className="border-b border-(--border) text-(--text)">
							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								Trainee
							</th>

							<th scope="col" className="px-4 py-3 font-semibold">
								Scenario
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								Status
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								<span className="inline-flex items-center gap-1">
									Date
									<ArrowDownIcon size={14} />
								</span>
							</th>

							<th scope="col" className="w-20 px-4 py-3">
								<span className="sr-only">Actions</span>
							</th>
						</tr>
					</thead>

					<tbody>
						{assignments.length > 0 ? (
							assignments.map((row) => (
								<tr
									key={row.id}
									className="border-b border-(--border) last:border-b-0"
								>
									<td className="whitespace-nowrap px-4 py-5 font-medium text-(--text)">
										{row.trainee}
									</td>

									<td className="px-4 py-5 text-(--text)">{row.scenario}</td>

									<td className="px-4 py-5">
										<StatusBadge status={row.status} size="sm" />
									</td>

									<td className="whitespace-nowrap px-4 py-5 text-(--text)">
										{row.date}
									</td>

									<td className="px-4 py-5 text-right">
										<button
											type="button"
											aria-label={`View assignment ${row.id}`}
											className="whitespace-nowrap text-sm font-semibold text-(--text) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
										>
											View
										</button>
									</td>
								</tr>
							))
						) : (
							<tr>
								<td
									colSpan={5}
									className="px-4 py-10 text-center text-sm text-(--text2)"
								>
									No assignments to display.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}

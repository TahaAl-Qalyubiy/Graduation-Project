import AvatarPlaceholder from "./AvatarPlaceholder";
import StatusBadge from "./StatusBadge";
import TableToolbar from "./TableToolbar";
import { MoreIcon } from "./icons";

export default function UsersTable({ users = [], onActionsClick }) {
	return (
		<div className="border border-(--border) bg-(--surface)">
			<TableToolbar />

			<div className="overflow-x-auto">
				<table className="w-full min-w-180 border-collapse text-left text-sm">
					{/* Table Header */}
					<thead>
						<tr className="border-b border-(--border) text-(--text)">
							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								ID
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								Name / Email
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								Role
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								Account Status
							</th>

							<th scope="col" className="w-14 px-4 py-3">
								<span className="sr-only">Actions</span>
							</th>
						</tr>
					</thead>

					{/* Table Body */}
					<tbody>
						{users.length > 0 ? (
							users.map((user) => (
								<tr
									key={user.id}
									className="border-b border-(--border) last:border-b-0"
								>
									{/* ID */}
									<td className="whitespace-nowrap px-4 py-4 text-(--text)">
										{user.id}
									</td>

									{/* User Information */}
									<td className="px-4 py-4">
										<div className="flex items-center gap-3">
											<AvatarPlaceholder size="md" />

											<div className="min-w-0">
												<p className="truncate font-medium text-(--text)">
													{user.name}
												</p>

												<p className="truncate text-xs text-(--text2)">
													{user.email}
												</p>
											</div>
										</div>
									</td>

									{/* Role */}
									<td className="whitespace-nowrap px-4 py-4 text-(--text)">
										{user.role}
									</td>

									{/* Account Status */}
									<td className="whitespace-nowrap px-4 py-4">
										<StatusBadge status={user.status} />
									</td>

									{/* Actions */}
									<td className="px-4 py-4 text-right">
										<button
											type="button"
											aria-label={`Actions for user ${user.id}`}
											onClick={() => onActionsClick?.(user)}
											className="rounded p-1 text-(--text) transition-colors hover:bg-(--surface-2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
										>
											<MoreIcon size={18} />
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
									No users to display.
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}

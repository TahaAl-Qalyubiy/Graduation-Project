import AvatarPlaceholder from "./AvatarPlaceholder";
import StatusBadge from "./StatusBadge";
import TableToolbar from "./TableToolbar";
import { MoreIcon } from "./icons";

export default function UsersTable({
	users = [],
	startIndex = 0,
	onActionsClick,
	search,
	setSearch,
	filter,
	setFilter,
	resultsText,
}) {
	return (
		<div className="overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-sm">
			<TableToolbar
				searchValue={search}
				onSearchChange={setSearch}
				filterValue={filter}
				onFilterChange={setFilter}
				resultsText={resultsText}
			/>

			<div className="overflow-x-auto">
				<table className="w-full min-w-180 border-collapse text-left text-sm">
					<thead>
						<tr className="border-b border-(--border) bg-(--table-header) text-(--text2)">
							<th
								scope="col"
								className="whitespace-nowrap px-5 py-3 text-xs font-semibold"
							>
								#
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-5 py-3 text-xs font-semibold"
							>
								Name / Email
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-5 py-3 text-xs font-semibold"
							>
								Role
							</th>

							<th
								scope="col"
								className="whitespace-nowrap px-5 py-3 text-xs font-semibold"
							>
								Account Status
							</th>

							<th scope="col" className="w-14 px-5 py-3">
								<span className="sr-only">Actions</span>
							</th>
						</tr>
					</thead>

					<tbody>
						{users.length > 0 ? (
							users.map((user, index) => {
								const accountStatus = user.pending
									? "Pending"
									: user.is_active
										? "Active"
										: "Disabled";

								return (
									<tr
										key={user.id ?? user.allowed_email_id}
										className="border-b border-(--border) last:border-b-0 transition-colors hover:bg-(--table-row-hover)"
									>
										{/* Sequential Number */}
										<td className="whitespace-nowrap px-5 py-3.5 text-xs text-(--text2)">
											{startIndex + index + 1}
										</td>

										{/* User Information */}
										<td className="px-5 py-3.5">
											<div className="flex items-center gap-3">
												<AvatarPlaceholder size="md" />

												<div className="min-w-0">
													<p className="truncate font-medium text-(--text)">
														{user.name || "—"}
													</p>

													<p className="truncate text-xs text-(--text2)">
														{user.email || user.allowed_email_id}
													</p>
												</div>
											</div>
										</td>

										{/* Role */}
										<td className="whitespace-nowrap px-5 py-3.5 text-(--text)">
											<span className="capitalize">{user.role || "—"}</span>
										</td>

										{/* Account Status */}
										<td className="whitespace-nowrap px-5 py-3.5">
											<StatusBadge status={accountStatus} />
										</td>

										{/* Actions */}
										<td className="px-5 py-3.5 text-right">
											{!user.pending && (
												<button
													type="button"
													aria-label={`Actions for user ${user.name}`}
													onClick={() => onActionsClick?.(user)}
													className="rounded-lg p-1.5 text-(--text2) transition-colors hover:bg-(--bg2) hover:text-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
												>
													<MoreIcon size={18} />
												</button>
											)}
										</td>
									</tr>
								);
							})
						) : (
							<tr>
								<td
									colSpan={5}
									className="px-4 py-12 text-center text-sm text-(--text2)"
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

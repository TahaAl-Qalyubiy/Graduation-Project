import { useState } from "react";
import { SearchIcon, FilterIcon } from "./icons";

const filterOptions = [
	{ label: "All users", value: "all", group: "main" },
	{ label: "Role: Trainee", value: "trainee", group: "role" },
	{ label: "Role: Supervisor", value: "supervisor", group: "role" },
	{ label: "Role: Admin", value: "admin", group: "role" },
	{ label: "Status: Active", value: "active", group: "status" },
	{ label: "Status: Disabled", value: "disabled", group: "status" },
];

export default function TableToolbar({
	resultsText = "",
	searchValue = "",
	onSearchChange,
	filterValue = "all",
	onFilterChange,
}) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="flex flex-col gap-3 border-b border-(--border) bg-(--surface) p-4 sm:flex-row sm:items-center sm:justify-between">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-center">
				<label className="flex w-full items-center gap-2 rounded-xl border border-(--border) bg-(--bg) px-3 py-2 sm:w-56">
					<SearchIcon size={16} className="shrink-0 text-(--text2)" />
					<input
						type="search"
						value={searchValue}
						onChange={(e) => onSearchChange?.(e.target.value)}
						placeholder="Search users..."
						aria-label="Search users"
						className="w-full min-w-0 bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text2)"
					/>
				</label>

				<div className="relative">
					<button
						type="button"
						aria-expanded={isOpen}
						onClick={() => setIsOpen((prev) => !prev)}
						className="inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-4 py-2 text-sm text-(--text) transition-colors hover:bg-(--surface-2)"
					>
						<FilterIcon size={15} />
						Filters
					</button>

					{isOpen && (
						<div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-xl border border-(--border) bg-(--elevated) p-2 shadow-xl">
							<p className="px-3 py-2 text-xs font-semibold tracking-wider text-(--text2)">
								FILTER USERS
							</p>

							{filterOptions.map((option, index) => (
								<div key={option.value}>
									{option.group === "status" && index > 0 && (
										<div className="my-2 border-t border-(--border)" />
									)}

									<button
										type="button"
										onClick={() => {
											onFilterChange?.(option.value);
											setIsOpen(false);
										}}
										className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-(--text) transition-colors hover:bg-(--surface-2)"
									>
										{option.label}
										{filterValue === option.value && (
											<span className="font-semibold text-(--primary)">✓</span>
										)}
									</button>
								</div>
							))}
						</div>
					)}
				</div>
			</div>

			<p className="whitespace-nowrap text-xs text-(--text2)">{resultsText}</p>
		</div>
	);
}

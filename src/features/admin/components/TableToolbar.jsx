import { SearchIcon, FilterIcon } from "./icons";

/**
 * Search input + Filters button + results count.
 * UI only — no search or filtering logic.
 */
export default function TableToolbar({ resultsText = "Showing 1-50 of 500" }) {
	return (
		<div className="flex flex-col gap-3 border-b border-(--border) p-4 sm:flex-row sm:items-center sm:justify-between">
			{/* Search and Filters */}
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
				{/* Search */}
				<label className="flex w-full items-center gap-2 border border-(--border) bg-(--bg) px-3 py-2 sm:w-64">
					<SearchIcon size={16} className="shrink-0 text-(--text2)" />

					<input
						type="text"
						placeholder="Search"
						aria-label="Search table"
						className="w-full min-w-0 bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text2)"
					/>
				</label>

				{/* Filters */}
				<button
					type="button"
					className="inline-flex items-center justify-center gap-2 border border-(--border) bg-(--surface) px-4 py-2 text-sm text-(--text) transition-colors hover:bg-(--surface-2)"
				>
					<FilterIcon size={16} className="shrink-0" />
					Filters
				</button>
			</div>

			{/* Results Count */}
			<p className="whitespace-nowrap text-xs text-(--text2)">{resultsText}</p>
		</div>
	);
}

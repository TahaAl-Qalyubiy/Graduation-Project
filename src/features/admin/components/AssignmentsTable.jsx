import { useEffect, useRef, useState } from "react";

import Button from "./Button";
import AssignmentStatusBadge from "./AssignmentStatusBadge";
import {
	ArrowDownIcon,
	CloseIcon,
	FilterIcon,
	SearchIcon,
} from "./icons";
import { ASSIGNMENT_STATUS_FILTER_OPTIONS } from "../utils/assignmentUtils";

function AssignmentsSkeletonRows() {
	return Array.from({ length: 6 }, (_, index) => (
		<tr key={index} className="border-b border-(--border) last:border-b-0">
			<td className="px-5 py-4">
				<div className="h-4 w-32 animate-pulse rounded bg-(--surface-2)" />
			</td>
			<td className="px-5 py-4">
				<div className="h-4 w-48 animate-pulse rounded bg-(--surface-2)" />
			</td>
			<td className="px-5 py-4">
				<div className="h-6 w-24 animate-pulse rounded-full bg-(--surface-2)" />
			</td>
			<td className="px-5 py-4">
				<div className="h-4 w-24 animate-pulse rounded bg-(--surface-2)" />
			</td>
			<td className="px-5 py-4 text-right">
				<div className="ml-auto h-4 w-10 animate-pulse rounded bg-(--surface-2)" />
			</td>
		</tr>
	));
}

export default function AssignmentsTable({
	assignments = [],
	rawCount = 0,
	searchValue = "",
	onSearchChange,
	statusFilter = "all",
	onStatusFilterChange,
	sortDirection = "desc",
	onToggleSort,
	resultsText = "",
	isLoading = false,
	isFetching = false,
	isPlaceholderData = false,
	isError = false,
	errorMessage = "",
	onRetry,
	onClearFilters,
	onClearSearch,
	onViewClick,
}) {
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const filterMenuRef = useRef(null);

	useEffect(() => {
		if (!isFilterOpen) return;

		const handlePointerDown = (event) => {
			if (
				filterMenuRef.current &&
				!filterMenuRef.current.contains(event.target)
			) {
				setIsFilterOpen(false);
			}
		};

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				setIsFilterOpen(false);
			}
		};

		document.addEventListener("mousedown", handlePointerDown);
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("mousedown", handlePointerDown);
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isFilterOpen]);

	const activeStatusOption = ASSIGNMENT_STATUS_FILTER_OPTIONS.find(
		(option) => option.value === statusFilter,
	);
	const hasStatusFilter = statusFilter !== "all";
	const hasSearch = searchValue.trim().length > 0;
	const isNoSearchMatches = hasSearch && rawCount > 0 && assignments.length === 0;

	return (
		<div className="overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-sm">
			{/* Toolbar */}
			<div className="flex flex-col gap-3 border-b border-(--border) bg-(--surface) p-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
					{/* Search Input */}
					<label className="flex w-full items-center gap-2 rounded-xl border border-(--border) bg-(--bg) px-3 py-2 focus-within:border-(--primary) sm:w-64">
						<SearchIcon size={16} className="shrink-0 text-(--text2)" />
						<input
							type="search"
							value={searchValue}
							onChange={(event) => onSearchChange?.(event.target.value)}
							placeholder="Search"
							aria-label="Search assignments on current page"
							className="w-full min-w-0 bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text2)"
						/>
						{hasSearch && (
							<button
								type="button"
								onClick={() => onSearchChange?.("")}
								aria-label="Clear search"
								className="rounded p-0.5 text-(--text2) transition-colors hover:text-(--text)"
							>
								<CloseIcon size={14} />
							</button>
						)}
					</label>

					{/* Status Filters Dropdown */}
					<div className="relative" ref={filterMenuRef}>
						<button
							type="button"
							aria-expanded={isFilterOpen}
							aria-haspopup="menu"
							onClick={() => setIsFilterOpen((prev) => !prev)}
							className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm transition-colors ${
								hasStatusFilter
									? "border-(--primary) bg-(--surface-2) font-medium text-(--text)"
									: "border-(--border) bg-(--surface) text-(--text) hover:bg-(--surface-2)"
							}`}
						>
							<FilterIcon size={15} />
							<span>
								{hasStatusFilter
									? `Status: ${activeStatusOption?.label ?? statusFilter}`
									: "Filters"}
							</span>
						</button>

						{isFilterOpen && (
							<div
								role="menu"
								className="absolute left-0 top-full z-30 mt-2 w-56 rounded-xl border border-(--border) bg-(--elevated) p-2 shadow-xl"
							>
								<p className="px-3 py-2 text-xs font-semibold tracking-wider text-(--text2) uppercase">
									Filter by Status
								</p>

								{ASSIGNMENT_STATUS_FILTER_OPTIONS.map((option) => (
									<button
										key={option.value}
										type="button"
										role="menuitemradio"
										aria-checked={statusFilter === option.value}
										onClick={() => {
											onStatusFilterChange?.(option.value);
											setIsFilterOpen(false);
										}}
										className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-(--text) transition-colors hover:bg-(--surface-2)"
									>
										<span>{option.label}</span>
										{statusFilter === option.value && (
											<span className="font-semibold text-(--primary)">✓</span>
										)}
									</button>
								))}
							</div>
						)}
					</div>
				</div>

				<div className="flex items-center gap-2 text-xs text-(--text2)">
					{isFetching && !isLoading && (
						<span
							className="inline-block h-2 w-2 animate-pulse rounded-full bg-(--primary)"
							aria-hidden="true"
						/>
					)}
					{resultsText && (
						<p className="whitespace-nowrap">{resultsText}</p>
					)}
				</div>
			</div>

			{/* Error State */}
			{isError ? (
				<div
					role="alert"
					className="flex flex-col items-center justify-center px-6 py-12 text-center"
				>
					<p className="text-base font-semibold text-(--text)">
						Unable to load assignments
					</p>
					<p className="mt-1.5 max-w-md text-sm text-(--text2)">
						{errorMessage || "Something went wrong. Please try again."}
					</p>
					<div className="mt-5 flex flex-wrap items-center justify-center gap-3">
						<Button variant="outline" onClick={onRetry}>
							Try again
						</Button>
						{(hasStatusFilter || hasSearch) && (
							<Button variant="outline" onClick={onClearFilters}>
								Reset filters
							</Button>
						)}
					</div>
				</div>
			) : (
				<div
					className={`overflow-x-auto transition-opacity ${
						isPlaceholderData ? "opacity-60" : "opacity-100"
					}`}
				>
					<table className="w-full min-w-170 border-collapse text-left text-sm">
						<thead>
							<tr className="border-b border-(--border) bg-(--table-header) text-(--text)">
								<th
									scope="col"
									className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold"
								>
									Trainee
								</th>

								<th
									scope="col"
									className="px-5 py-3.5 text-xs font-semibold"
								>
									Scenario
								</th>

								<th
									scope="col"
									className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold"
								>
									Status
								</th>

								<th
									scope="col"
									className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold"
								>
									<button
										type="button"
										onClick={onToggleSort}
										aria-label={`Sort by date ${sortDirection === "desc" ? "ascending" : "descending"}`}
										className="inline-flex items-center gap-1 text-xs font-semibold text-(--text) transition-colors hover:text-(--primary)"
									>
										<span>Date</span>
										<ArrowDownIcon
											size={14}
											className={`transition-transform ${
												sortDirection === "asc" ? "rotate-180" : ""
											}`}
										/>
									</button>
								</th>

								<th scope="col" className="w-20 px-5 py-3.5">
									<span className="sr-only">View</span>
								</th>
							</tr>
						</thead>

						<tbody>
							{isLoading ? (
								<AssignmentsSkeletonRows />
							) : assignments.length > 0 ? (
								assignments.map((row) => (
									<tr
										key={row.id ?? `${row.traineeName}-${row.scenarioTitle}`}
										className="border-b border-(--border) last:border-b-0 transition-colors hover:bg-(--table-row-hover)"
									>
										<td className="whitespace-nowrap px-5 py-4 font-medium text-(--text)">
											<div className="min-w-0">
												<p className="truncate">{row.traineeName || "—"}</p>
											</div>
										</td>

										<td className="px-5 py-4 text-(--text2)">
											<p className="line-clamp-1">{row.scenarioTitle || "—"}</p>
										</td>

										<td className="whitespace-nowrap px-5 py-4">
											<AssignmentStatusBadge status={row.status} />
										</td>

										<td className="whitespace-nowrap px-5 py-4 text-(--text2)">
											{row.assignedDate || "—"}
										</td>

										<td className="px-5 py-4 text-right">
											<button
												type="button"
												disabled={!row.id}
												aria-label={`View assignment ${row.scenarioTitle || row.id}`}
												onClick={() => onViewClick?.(row)}
												className="whitespace-nowrap rounded-md px-2 py-1 text-sm font-semibold text-(--text) transition-colors hover:bg-(--surface-2) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) disabled:cursor-not-allowed disabled:opacity-40"
											>
												View
											</button>
										</td>
									</tr>
								))
							) : (
								<tr>
									<td colSpan={5} className="px-6 py-12 text-center">
										{isNoSearchMatches ? (
											<div className="space-y-2">
												<p className="text-sm font-semibold text-(--text)">
													No matching assignments on this page
												</p>
												<p className="text-xs text-(--text2)">
													Search filters records loaded on the current page. Try
													a different keyword or clear search.
												</p>
												<div className="pt-2">
													<Button variant="outline" onClick={onClearSearch}>
														Clear search
													</Button>
												</div>
											</div>
										) : hasStatusFilter ? (
											<div className="space-y-2">
												<p className="text-sm font-semibold text-(--text)">
													No assignments match this status
												</p>
												<p className="text-xs text-(--text2)">
													Try selecting another status filter to see more
													assignments.
												</p>
												<div className="pt-2">
													<Button variant="outline" onClick={onClearFilters}>
														Reset filters
													</Button>
												</div>
											</div>
										) : (
											<div className="space-y-1">
												<p className="text-sm font-semibold text-(--text)">
													No assignments yet
												</p>
												<p className="text-xs text-(--text2)">
													Assigned training scenarios and trainee progress will
													appear here.
												</p>
											</div>
										)}
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}

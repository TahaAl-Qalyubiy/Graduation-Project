import { useMemo, useState } from "react";

import PageHeader from "../components/PageHeader";
import AssignmentsTable from "../components/AssignmentsTable";
import Pagination from "../components/Pagination";
import AssignmentDetailsModal from "../components/AssignmentDetailsModal";

import { useCompanyAssignments } from "../hooks/useCompanyAssignments";
import { getApiErrorMessage } from "../../../utils/apiError";
import {
	COMPANY_ASSIGNMENTS_DESCRIPTION,
	extractDashboardPayload,
} from "../utils/assignmentUtils";

const PAGE_SIZE = 10;

export default function CompanyAssignmentsPage() {
	const [currentPage, setCurrentPage] = useState(1);
	const [statusFilter, setStatusFilter] = useState("all");
	const [search, setSearch] = useState("");
	const [sortDirection, setSortDirection] = useState("desc");
	const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);

	const queryFilters = useMemo(
		() => ({
			page: currentPage,
			page_size: PAGE_SIZE,
			status: statusFilter !== "all" ? statusFilter : undefined,
		}),
		[currentPage, statusFilter],
	);

	const queryAssignments = useCompanyAssignments(queryFilters);

	const { items, total, pageSize, totalPages } = useMemo(
		() => extractDashboardPayload(queryAssignments.data, PAGE_SIZE),
		[queryAssignments.data],
	);

	// Client-side search over the currently fetched page (GET /supervisor/dashboard
	// does not expose a backend search parameter) + date sort toggle.
	const visibleAssignments = useMemo(() => {
		const normalizedQuery = search.trim().toLowerCase();

		const matched = normalizedQuery
			? items.filter((item) => {
					const haystack = [
						item.traineeName,
						item.traineeEmail,
						item.scenarioTitle,
						item.statusLabel,
						item.assignedDate,
					]
						.filter(Boolean)
						.join(" ")
						.toLowerCase();

					return haystack.includes(normalizedQuery);
				})
			: items;

		return [...matched].sort((a, b) => {
			if (a.assignedTimestamp === null && b.assignedTimestamp === null) {
				return 0;
			}
			if (a.assignedTimestamp === null) return 1;
			if (b.assignedTimestamp === null) return -1;

			return sortDirection === "desc"
				? b.assignedTimestamp - a.assignedTimestamp
				: a.assignedTimestamp - b.assignedTimestamp;
		});
	}, [items, search, sortDirection]);

	const arrayOfPages = useMemo(
		() =>
			totalPages > 1
				? Array.from({ length: totalPages }, (_, index) => index + 1)
				: [],
		[totalPages],
	);

	const resultsText = useMemo(() => {
		if (queryAssignments.isLoading) return "Loading...";
		if (queryAssignments.isError) return "";
		if (total === 0 || items.length === 0) return "Showing 0 of 0";

		if (search.trim()) {
			return `Showing ${visibleAssignments.length} of ${items.length} on page ${currentPage} (${total} total)`;
		}

		const start = (currentPage - 1) * pageSize + 1;
		const end = Math.min(start + items.length - 1, total);
		return `Showing ${start}–${end} of ${total}`;
	}, [
		queryAssignments.isLoading,
		queryAssignments.isError,
		total,
		items.length,
		search,
		visibleAssignments.length,
		currentPage,
		pageSize,
	]);

	const handleStatusFilterChange = (nextStatus) => {
		setStatusFilter(nextStatus);
		setCurrentPage(1);
	};

	const handleClearFilters = () => {
		setStatusFilter("all");
		setSearch("");
		setCurrentPage(1);
	};

	const handleToggleSort = () => {
		setSortDirection((prev) => (prev === "desc" ? "asc" : "desc"));
	};

	const handleViewAssignment = (assignment) => {
		if (!assignment?.id) return;
		setSelectedAssignmentId(assignment.id);
	};

	return (
		<>
			<PageHeader
				eyebrow="TRAINING ANALYTICS"
				title="Company assignments dashboard"
				description={COMPANY_ASSIGNMENTS_DESCRIPTION}
			/>

			<AssignmentsTable
				assignments={visibleAssignments}
				rawCount={items.length}
				searchValue={search}
				onSearchChange={setSearch}
				statusFilter={statusFilter}
				onStatusFilterChange={handleStatusFilterChange}
				sortDirection={sortDirection}
				onToggleSort={handleToggleSort}
				resultsText={resultsText}
				isLoading={queryAssignments.isLoading}
				isFetching={queryAssignments.isFetching}
				isPlaceholderData={queryAssignments.isPlaceholderData}
				isError={queryAssignments.isError}
				errorMessage={
					queryAssignments.isError
						? getApiErrorMessage(queryAssignments.error)
						: ""
				}
				onRetry={() => queryAssignments.refetch()}
				onClearFilters={handleClearFilters}
				onClearSearch={() => setSearch("")}
				onViewClick={handleViewAssignment}
			/>

			{!queryAssignments.isError && arrayOfPages.length > 1 && (
				<Pagination
					currentPage={currentPage}
					onPageChange={setCurrentPage}
					pages={arrayOfPages}
					disabled={queryAssignments.isFetching}
				/>
			)}

			<AssignmentDetailsModal
				open={Boolean(selectedAssignmentId)}
				assignmentId={selectedAssignmentId}
				onClose={() => setSelectedAssignmentId(null)}
			/>
		</>
	);
}

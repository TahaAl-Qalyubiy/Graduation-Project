import { useEffect, useMemo, useState } from "react";

import PageHeader from "../components/PageHeader";
import Button from "../components/Button";
import Pagination from "../components/Pagination";
import SopDocumentCard from "../components/SopDocumentCard";
import UploadSopModal from "../components/UploadSopModal";
import EditSopModal from "../components/EditSopModal";
import UploadSuccessDialog from "../components/UploadSuccessDialog";
import {
	CloseIcon,
	DocumentIcon,
	PlusIcon,
	SearchIcon,
} from "../components/icons";

import { useSops } from "../hooks/useSops";
import { getApiErrorMessage } from "../../../utils/apiError";
import {
	SOP_LIBRARY_DESCRIPTION,
	SOP_STATUS_FILTER_OPTIONS,
	extractSopsPayload,
	groupSopVersions,
} from "../utils/sopUtils";

const PAGE_SIZE = 12;

function SopCardsSkeleton() {
	return (
		<div
			className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
			aria-busy="true"
			aria-label="Loading SOP documents"
		>
			{Array.from({ length: 6 }, (_, index) => (
				<div
					key={index}
					className="flex flex-col rounded-2xl border border-(--border) bg-(--surface) p-5"
				>
					<div className="flex items-start gap-3.5">
						<div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-(--surface-2)" />
						<div className="min-w-0 flex-1 space-y-2 pt-0.5">
							<div className="h-4 w-3/4 animate-pulse rounded bg-(--surface-2)" />
							<div className="h-3 w-1/2 animate-pulse rounded bg-(--surface-2)" />
						</div>
					</div>
					<div className="mt-4 space-y-2">
						<div className="h-3 w-full animate-pulse rounded bg-(--surface-2)" />
						<div className="h-3 w-5/6 animate-pulse rounded bg-(--surface-2)" />
					</div>
					<div className="mt-6 h-9 w-full animate-pulse rounded-lg bg-(--surface-2)" />
				</div>
			))}
		</div>
	);
}

export default function SopDocumentsPage() {
	const [dialog, setDialog] = useState(null);
	const [selectedSop, setSelectedSop] = useState(null);
	const [successMessage, setSuccessMessage] = useState(
		"Document uploaded successfully!",
	);

	const [searchInput, setSearchInput] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [currentPage, setCurrentPage] = useState(1);

	// Debounce search input before sending API request
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchInput.trim());
		}, 300);

		return () => clearTimeout(timer);
	}, [searchInput]);

	const queryFilters = useMemo(
		() => ({
			search: debouncedSearch || undefined,
			status: statusFilter !== "all" ? statusFilter : undefined,
			limit: PAGE_SIZE,
			offset: (currentPage - 1) * PAGE_SIZE,
		}),
		[debouncedSearch, statusFilter, currentPage],
	);

	const querySops = useSops(queryFilters);

	const { items: rawSops, total } = useMemo(
		() => extractSopsPayload(querySops.data),
		[querySops.data],
	);

	const sops = useMemo(() => groupSopVersions(rawSops), [rawSops]);

	const hasActiveFilters = Boolean(debouncedSearch || statusFilter !== "all");

	const totalPages =
		typeof total === "number" ? Math.ceil(total / PAGE_SIZE) : null;
	const arrayOfPages =
		totalPages && totalPages > 1
			? Array.from({ length: totalPages }, (_, index) => index + 1)
			: [];

	const showOffsetPagination =
		totalPages === null && (currentPage > 1 || rawSops.length === PAGE_SIZE);

	const resultsText = useMemo(() => {
		if (querySops.isLoading) return "Loading documents...";
		if (querySops.isError) return "";

		if (typeof total === "number") {
			if (total === 0) return "0 documents";
			const start = (currentPage - 1) * PAGE_SIZE + 1;
			const end = Math.min(currentPage * PAGE_SIZE, total);
			return `Showing ${start}–${end} of ${total}`;
		}

		if (sops.length === 0) return "0 documents";
		return `${sops.length} ${sops.length === 1 ? "document" : "documents"}`;
	}, [querySops.isLoading, querySops.isError, total, currentPage, sops.length]);

	const closeDialog = () => {
		setDialog(null);
		setSelectedSop(null);
	};

	const handleSearchChange = (value) => {
		setSearchInput(value);
		setCurrentPage(1);
	};

	const handleStatusChange = (value) => {
		setStatusFilter(value);
		setCurrentPage(1);
	};

	const handleClearFilters = () => {
		setSearchInput("");
		setDebouncedSearch("");
		setStatusFilter("all");
		setCurrentPage(1);
	};

	const handleEdit = (document) => {
		setSelectedSop(document);
		setDialog("edit");
	};

	const handleUploadSuccess = () => {
		setSuccessMessage("Document uploaded successfully!");
		setSelectedSop(null);
		setCurrentPage(1);
		setDialog("success");
	};

	const handleEditSuccess = ({ fileReplaced, updatedSop } = {}) => {
		const versionLabel = updatedSop?.currentVersionLabel;

		if (fileReplaced) {
			setSuccessMessage(
				versionLabel
					? `New SOP version (${versionLabel}) created successfully!`
					: "New SOP version uploaded successfully!",
			);
		} else if (versionLabel) {
			setSuccessMessage(
				`Document updated (${versionLabel}) successfully!`,
			);
		} else {
			setSuccessMessage("Document updated successfully!");
		}

		setSelectedSop(null);
		setDialog("success");
	};

	return (
		<>
			<PageHeader
				eyebrow="KNOWLEDGE BASE"
				title="SOP Documents library"
				description={SOP_LIBRARY_DESCRIPTION}
				action={
					<Button variant="primary" onClick={() => setDialog("upload")}>
						<PlusIcon size={16} />
						Upload new SOP
					</Button>
				}
			/>

			{/* Search & Status Filter Toolbar */}
			<div className="mb-5 flex flex-col gap-3 rounded-2xl border border-(--border) bg-(--surface) p-3.5 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
					<label className="flex w-full items-center gap-2 rounded-xl border border-(--border) bg-(--bg) px-3 py-2 focus-within:border-(--primary) sm:w-64">
						<SearchIcon size={16} className="shrink-0 text-(--text2)" />
						<input
							type="search"
							value={searchInput}
							onChange={(event) => handleSearchChange(event.target.value)}
							placeholder="Search SOPs..."
							aria-label="Search SOP documents"
							className="w-full min-w-0 bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text2)"
						/>
						{searchInput && (
							<button
								type="button"
								onClick={() => handleSearchChange("")}
								aria-label="Clear search"
								className="rounded p-0.5 text-(--text2) hover:text-(--text)"
							>
								<CloseIcon size={14} />
							</button>
						)}
					</label>

					<div
						role="group"
						aria-label="Filter SOPs by status"
						className="inline-flex w-fit items-center gap-1 rounded-xl border border-(--border) bg-(--bg) p-1"
					>
						{SOP_STATUS_FILTER_OPTIONS.map((option) => {
							const active = statusFilter === option.value;
							return (
								<button
									key={option.value}
									type="button"
									aria-pressed={active}
									onClick={() => handleStatusChange(option.value)}
									className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
										active
											? "bg-(--btn-primary-bg) text-(--btn-primary-text)"
											: "text-(--text2) hover:bg-(--surface-2) hover:text-(--text)"
									}`}
								>
									{option.label}
								</button>
							);
						})}
					</div>
				</div>

				<div className="flex items-center gap-2 text-xs text-(--text2)">
					{querySops.isFetching && !querySops.isLoading && (
						<span className="inline-block h-2 w-2 animate-pulse rounded-full bg-(--primary)" />
					)}
					{resultsText && <span className="whitespace-nowrap">{resultsText}</span>}
				</div>
			</div>

			{/* Main Content States */}
			{querySops.isLoading ? (
				<SopCardsSkeleton />
			) : querySops.isError ? (
				<div
					role="alert"
					className="flex flex-col items-center justify-center rounded-2xl border border-red-500/25 bg-(--surface) px-6 py-12 text-center"
				>
					<p className="text-base font-semibold text-(--text)">
						Unable to load SOP documents
					</p>
					<p className="mt-1.5 max-w-md text-sm text-(--text2)">
						{getApiErrorMessage(querySops.error)}
					</p>
					<div className="mt-5 flex flex-wrap items-center justify-center gap-3">
						<Button variant="outline" onClick={() => querySops.refetch()}>
							Try again
						</Button>
						{hasActiveFilters && (
							<Button variant="outline" onClick={handleClearFilters}>
								Reset filters
							</Button>
						)}
					</div>
				</div>
			) : sops.length === 0 ? (
				<div className="flex flex-col items-center justify-center rounded-2xl border border-(--border) bg-(--surface) px-6 py-14 text-center">
					<span
						className="flex h-12 w-12 items-center justify-center rounded-2xl bg-(--surface-2) text-(--text2)"
						aria-hidden="true"
					>
						<DocumentIcon size={24} />
					</span>

					{currentPage > 1 ? (
						<>
							<h2 className="mt-4 text-base font-semibold text-(--text)">
								No more SOP documents
							</h2>
							<p className="mt-1 max-w-md text-sm text-(--text2)">
								There are no documents on page {currentPage}.
							</p>
							<Button
								variant="outline"
								className="mt-5"
								onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
							>
								Previous page
							</Button>
						</>
					) : hasActiveFilters ? (
						<>
							<h2 className="mt-4 text-base font-semibold text-(--text)">
								No matching SOP documents
							</h2>
							<p className="mt-1 max-w-md text-sm text-(--text2)">
								Try adjusting your search query or status filter.
							</p>
							<Button
								variant="outline"
								className="mt-5"
								onClick={handleClearFilters}
							>
								Clear filters
							</Button>
						</>
					) : (
						<>
							<h2 className="mt-4 text-base font-semibold text-(--text)">
								No SOP documents yet
							</h2>
							<p className="mt-1 max-w-md text-sm text-(--text2)">
								Upload your first standard operating procedure to start building
								your customer service knowledge base.
							</p>
							<Button
								variant="primary"
								className="mt-5"
								onClick={() => setDialog("upload")}
							>
								<PlusIcon size={16} />
								Upload new SOP
							</Button>
						</>
					)}
				</div>
			) : (
				<>
					<div
						className={`grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 xl:grid-cols-3 ${
							querySops.isPlaceholderData ? "opacity-60" : "opacity-100"
						}`}
					>
						{sops.map((doc) => (
							<SopDocumentCard
								key={doc.id ?? doc.code}
								document={doc}
								onEdit={handleEdit}
							/>
						))}
					</div>

					{/* Pagination when backend provides total count */}
					{arrayOfPages.length > 1 && (
						<Pagination
							currentPage={currentPage}
							onPageChange={setCurrentPage}
							pages={arrayOfPages}
							disabled={querySops.isFetching}
						/>
					)}

					{/* Offset pagination when backend omits total count */}
					{showOffsetPagination && (
						<Pagination
							mode="offset"
							currentPage={currentPage}
							hasNextPage={rawSops.length === PAGE_SIZE}
							disabled={querySops.isFetching}
							onPageChange={setCurrentPage}
						/>
					)}
				</>
			)}

			<UploadSopModal
				open={dialog === "upload"}
				onClose={closeDialog}
				onSuccess={handleUploadSuccess}
			/>

			<EditSopModal
				open={dialog === "edit"}
				sop={selectedSop}
				onClose={closeDialog}
				onSuccess={handleEditSuccess}
			/>

			<UploadSuccessDialog
				open={dialog === "success"}
				message={successMessage}
				onClose={closeDialog}
			/>
		</>
	);
}

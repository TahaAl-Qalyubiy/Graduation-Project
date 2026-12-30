import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

function getVisiblePages(currentPage, totalPages) {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, i) => i + 1);
	}

	const pages = [1];
	const start = Math.max(2, currentPage - 2);
	const end = Math.min(totalPages - 1, currentPage + 2);

	if (start > 2) pages.push("...");

	for (let page = start; page <= end; page++) {
		pages.push(page);
	}

	if (end < totalPages - 1) pages.push("...");

	pages.push(totalPages);
	return pages;
}

export default function Pagination({
	pages = [1, 2, 3, 4],
	currentPage = 1,
	onPageChange,
}) {
	const totalPages = pages.length;
	const visiblePages = getVisiblePages(currentPage, totalPages);

	const navBtn =
		"inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-3 py-2 text-sm text-(--text) transition-colors hover:bg-(--surface-2) disabled:cursor-not-allowed disabled:opacity-40";

	return (
		<nav
			aria-label="Pagination"
			className="mt-5 flex items-center justify-between gap-3"
		>
			<button
				type="button"
				disabled={currentPage <= 1}
				onClick={() => onPageChange(currentPage - 1)}
				className={navBtn}
			>
				<ChevronLeftIcon size={16} />
				<span className="hidden sm:inline">Prev</span>
			</button>

			<ul className="flex items-center gap-1">
				{visiblePages.map((page, index) => (
					<li key={`${page}-${index}`}>
						{page === "..." ? (
							<span className="flex h-9 min-w-9 items-center justify-center text-sm text-(--text2)">
								...
							</span>
						) : (
							<button
								type="button"
								disabled={page === currentPage}
								onClick={() => onPageChange(page)}
								aria-current={page === currentPage ? "page" : undefined}
								className={`h-9 min-w-9 rounded-lg px-2 text-sm transition-colors ${
									page === currentPage
										? "border border-(--primary) bg-(--primary) text-white"
										: "text-(--text) hover:bg-(--surface-2)"
								}`}
							>
								{page}
							</button>
						)}
					</li>
				))}
			</ul>

			<button
				type="button"
				disabled={currentPage >= totalPages}
				onClick={() => onPageChange(currentPage + 1)}
				className={navBtn}
			>
				<span className="hidden sm:inline">Next</span>
				<ChevronRightIcon size={16} />
			</button>
		</nav>
	);
}

import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

export default function Pagination({ pages = [1, 2, 3, 4], currentPage = 1 }) {
	const navBtn =
		"inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-(--border) bg-(--surface) px-4 py-1.5 text-sm text-(--text) transition-colors hover:bg-(--surface-2)";

	return (
		<nav
			aria-label="Pagination"
			className="mt-6 flex items-center justify-between gap-3"
		>
			{/* Previous */}
			<button type="button" aria-label="Previous page" className={navBtn}>
				<ChevronLeftIcon size={16} className="shrink-0" />
				<span className="hidden sm:inline">Prev</span>
			</button>

			{/* Page Numbers */}
			<ul className="flex items-center gap-1">
				{pages.map((page) => {
					const active = page === currentPage;

					return (
						<li key={page}>
							<button
								type="button"
								aria-current={active ? "page" : undefined}
								aria-label={`Page ${page}`}
								className={`
                  h-8 min-w-8 px-2 text-sm text-(--text)
                  transition-colors
                  ${
										active
											? "border border-(--border) bg-(--surface)"
											: "hover:bg-(--surface-2)"
									}
                `}
							>
								{page}
							</button>
						</li>
					);
				})}
			</ul>

			{/* Next */}
			<button type="button" aria-label="Next page" className={navBtn}>
				<span className="hidden sm:inline">Next</span>
				<ChevronRightIcon size={16} className="shrink-0" />
			</button>
		</nav>
	);
}

import { Link } from "react-router-dom";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";

import Button from "./Button";
import { ChevronRightIcon } from "./icons";

const STATUS_ITEMS = [
	{
		key: "not_started",
		label: "Not Started",
		badgeClass:
			"border-(--assignment-not-started-border) bg-(--assignment-not-started-bg) text-(--assignment-not-started-text)",
		barColor: "var(--assignment-not-started-text)",
	},
	{
		key: "in_progress",
		label: "In Progress",
		badgeClass:
			"border-(--assignment-in-progress-border) bg-(--assignment-in-progress-bg) text-(--assignment-in-progress-text)",
		barColor: "var(--primary)",
	},
	{
		key: "completed",
		label: "Completed",
		badgeClass:
			"border-(--assignment-completed-border) bg-(--assignment-completed-bg) text-(--assignment-completed-text)",
		barColor: "var(--assignment-completed-text)",
	},
	{
		key: "cancelled",
		label: "Cancelled",
		badgeClass:
			"border-(--assignment-cancelled-border) bg-(--assignment-cancelled-bg) text-(--assignment-cancelled-text)",
		barColor: "var(--assignment-cancelled-text)",
	},
];

function toCount(value) {
	return typeof value === "number" && Number.isFinite(value) && value >= 0
		? value
		: null;
}

export default function TrainingOverview({
	total = 0,
	counts = null,
	isLoading = false,
	isError = false,
	errorMessage = "",
	onRetry,
}) {
	const items = STATUS_ITEMS.map((item) => ({
		...item,
		count: toCount(counts?.[item.key]),
	}));

	const hasAnyCount = items.some((item) => item.count !== null);
	const statusSum = items.reduce((acc, item) => acc + (item.count ?? 0), 0);
	const isEmpty = !isLoading && !isError && total === 0 && statusSum === 0;
	const numberFormat = new Intl.NumberFormat("en-US");

	return (
		<section
			aria-labelledby="training-overview-heading"
			className="mt-6 rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-xs sm:p-6"
		>
			<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h2
						id="training-overview-heading"
						className="text-base font-bold text-(--text) sm:text-lg"
					>
						Training Overview
					</h2>
					<p className="mt-0.5 text-xs text-(--text2) sm:text-sm">
						Assignment status distribution across company training activity.
					</p>
				</div>

				{!isLoading && !isError && (
					<Link
						to="/admin/assignments"
						className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-(--text) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
					>
						<span>View all assignments</span>
						<ChevronRightIcon size={14} />
					</Link>
				)}
			</div>

			{isLoading ? (
				<div
					className="mt-5 space-y-4"
					aria-busy="true"
					aria-label="Loading training overview"
				>
					<div className="h-3 w-full animate-pulse rounded-full bg-(--surface-2)" />
					<div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
						{STATUS_ITEMS.map((item) => (
							<div
								key={item.key}
								className="rounded-xl border border-(--border) bg-(--bg) p-4"
							>
								<div className="h-4 w-20 animate-pulse rounded bg-(--surface-2)" />
								<div className="mt-3 h-7 w-12 animate-pulse rounded bg-(--surface-2)" />
							</div>
						))}
					</div>
				</div>
			) : isError ? (
				<div
					role="alert"
					className="mt-5 flex flex-col items-center justify-center rounded-xl border border-red-500/25 bg-(--bg) px-5 py-8 text-center"
				>
					<p className="text-sm font-semibold text-(--text)">
						Unable to load training overview
					</p>
					<p className="mt-1 max-w-md text-xs text-(--text2)">
						{errorMessage || "Something went wrong. Please try again."}
					</p>
					{onRetry && (
						<Button variant="outline" className="mt-4" onClick={onRetry}>
							Try again
						</Button>
					)}
				</div>
			) : isEmpty ? (
				<div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-(--border) bg-(--bg) px-5 py-9 text-center">
					<span
						className="flex h-11 w-11 items-center justify-center rounded-xl bg-(--surface-2) text-(--text2)"
						aria-hidden="true"
					>
						<AssignmentOutlinedIcon sx={{ fontSize: 22 }} />
					</span>
					<p className="mt-3 text-sm font-semibold text-(--text)">
						No training assignments yet
					</p>
					<p className="mt-1 max-w-md text-xs text-(--text2)">
						Status breakdowns for Not Started, In Progress, Completed, and
						Cancelled assignments will appear here once training scenarios are
						assigned.
					</p>
				</div>
			) : (
				<div className="mt-5 space-y-5">
					{/* Horizontal Status Distribution Bar */}
					{hasAnyCount && statusSum > 0 && (
						<div className="space-y-2">
							<div
								className="flex h-3 w-full overflow-hidden rounded-full bg-(--surface-2)"
								role="img"
								aria-label={`Assignment distribution: ${items
									.map((i) => `${i.label} ${i.count ?? 0}`)
									.join(", ")}`}
							>
								{items.map((item) => {
									if (!item.count) return null;
									const widthPct = (item.count / statusSum) * 100;
									return (
										<div
											key={item.key}
											style={{
												width: `${widthPct}%`,
												backgroundColor: item.barColor,
											}}
											title={`${item.label}: ${numberFormat.format(item.count)}`}
											className="h-full transition-all duration-300 first:rounded-l-full last:rounded-r-full"
										/>
									);
								})}
							</div>

							<p className="text-xs text-(--text2)">
								{numberFormat.format(total)}{" "}
								{total === 1 ? "total assignment" : "total assignments"}
							</p>
						</div>
					)}

					{/* Status Count Cards */}
					<div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
						{items.map((item) => (
							<div
								key={item.key}
								className="rounded-xl border border-(--border) bg-(--bg) p-4"
							>
								<div className="flex items-center justify-between gap-2">
									<span
										className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-none ${item.badgeClass}`}
									>
										{item.label}
									</span>
								</div>

								<p className="mt-3 text-2xl font-bold tracking-tight text-(--text) tabular-nums">
									{item.count !== null ? numberFormat.format(item.count) : "—"}
								</p>
							</div>
						))}
					</div>
				</div>
			)}
		</section>
	);
}

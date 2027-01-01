export default function StatCard({
	label,
	value,
	helperText,
	icon: Icon,
	accentClass = "bg-(--surface-2) text-(--text)",
	isLoading = false,
	isError = false,
	errorMessage = "",
	onRetry,
}) {
	const formattedValue =
		typeof value === "number" && Number.isFinite(value)
			? new Intl.NumberFormat("en-US").format(value)
			: "—";

	return (
		<div className="flex flex-col justify-between rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-xs transition-colors hover:border-(--primary)/50">
			<div className="flex items-start justify-between gap-3">
				<p className="text-xs font-semibold tracking-wider text-(--text2) uppercase">
					{label}
				</p>

				{Icon && (
					<span
						className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accentClass}`}
						aria-hidden="true"
					>
						<Icon sx={{ fontSize: 19 }} />
					</span>
				)}
			</div>

			<div className="mt-4">
				{isLoading ? (
					<div className="space-y-2" aria-busy="true" aria-label={`Loading ${label}`}>
						<div className="h-9 w-20 animate-pulse rounded-lg bg-(--surface-2)" />
						<div className="h-3.5 w-28 animate-pulse rounded bg-(--surface-2)" />
					</div>
				) : isError ? (
					<div role="alert" className="space-y-1.5">
						<p className="text-sm font-medium text-red-500">Unavailable</p>
						{errorMessage && (
							<p
								className="line-clamp-1 text-xs text-(--text2)"
								title={errorMessage}
							>
								{errorMessage}
							</p>
						)}
						{onRetry && (
							<button
								type="button"
								onClick={onRetry}
								className="text-xs font-semibold text-(--text) underline underline-offset-2 transition-colors hover:text-(--primary)"
							>
								Retry
							</button>
						)}
					</div>
				) : (
					<>
						<p className="text-3xl font-bold tracking-tight text-(--text) tabular-nums">
							{formattedValue}
						</p>
						{helperText && (
							<p className="mt-1 text-xs text-(--text2)">{helperText}</p>
						)}
					</>
				)}
			</div>
		</div>
	);
}

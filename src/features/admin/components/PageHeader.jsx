export default function PageHeader({ title, description, eyebrow, action }) {
	return (
		<header className="mb-5 border-b border-(--border) pb-5 sm:mb-6 sm:pb-6">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div className="max-w-3xl">
					{eyebrow && (
						<p className="mb-2 text-[10px] font-semibold tracking-[0.12em] text-(--text2)">
							{eyebrow}
						</p>
					)}

					<h1 className="text-2xl font-bold tracking-tight text-(--text) sm:text-3xl">
						{title}
					</h1>

					{description && (
						<p className="mt-1.5 text-sm leading-relaxed text-(--text2)">
							{description}
						</p>
					)}
				</div>

				{action && <div className="shrink-0">{action}</div>}
			</div>
		</header>
	);
}

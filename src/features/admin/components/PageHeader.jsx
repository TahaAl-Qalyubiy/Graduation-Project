export default function PageHeader({ title, description, action }) {
	return (
		<header className="mb-8 border-b border-(--border) pb-8 sm:mb-10">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div className="max-w-2xl">
					<h1 className="text-2xl font-bold text-(--text) sm:text-3xl">
						{title}
					</h1>
					{description && (
						<p className="mt-2 text-sm text-(--text2)">{description}</p>
					)}
				</div>
				{action && <div className="shrink-0">{action}</div>}
			</div>
		</header>
	);
}

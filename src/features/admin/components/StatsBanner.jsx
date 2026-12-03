export default function StatsBanner({ stats = [] }) {
	return (
		<section className="bg-(--surface) px-6 py-12 text-(--text) sm:px-10 sm:py-20 shadow-(--shadow)">
			<dl className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
				{stats.map((stat) => (
					<div key={stat.label} className="border-l border-(--border) pl-6">
						<dd className="text-5xl font-bold leading-none sm:text-6xl">
							{stat.value}
						</dd>

						<dt className="mt-3 text-base font-medium sm:text-lg">
							{stat.label}
						</dt>
					</div>
				))}
			</dl>
		</section>
	);
}

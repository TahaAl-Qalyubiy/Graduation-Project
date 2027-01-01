import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./icons";

export default function QuickAccessCard({ title, description, to, icon: Icon }) {
	return (
		<Link
			to={to}
			className="group flex h-full flex-col justify-between rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-xs transition-all hover:border-(--primary)/60 hover:bg-(--surface-2)/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
		>
			<div>
				{Icon && (
					<span
						className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-(--surface-2) text-(--text) transition-colors group-hover:bg-(--btn-primary-bg) group-hover:text-(--btn-primary-text)"
						aria-hidden="true"
					>
						<Icon sx={{ fontSize: 20 }} />
					</span>
				)}

				<h3 className="mt-4 text-base font-bold text-(--text)">{title}</h3>

				{description && (
					<p className="mt-1.5 text-sm leading-relaxed text-(--text2)">
						{description}
					</p>
				)}
			</div>

			<span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-(--text) transition-colors group-hover:text-(--primary)">
				<span>Open workspace</span>
				<ChevronRightIcon
					size={15}
					className="shrink-0 transition-transform group-hover:translate-x-0.5"
				/>
			</span>
		</Link>
	);
}

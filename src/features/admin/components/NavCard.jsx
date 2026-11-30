import { Link } from "react-router-dom";
import { ChevronRightIcon } from "./icons";

export default function NavCard({ title, to }) {
	return (
		<Link
			to={to}
			className="
        group flex min-h-40 flex-col justify-center
        border border-(--border)
        bg-(--surface) p-6
        transition-colors
        hover:bg-(--surface-2)
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-(--primary)
        sm:min-h-44
      "
		>
			<h2 className="text-xl font-bold leading-tight text-(--text) sm:text-2xl">
				{title}
			</h2>

			<span className="mt-4 inline-flex items-center gap-2 text-sm text-(--text)">
				Open
				<ChevronRightIcon
					size={16}
					className="shrink-0 transition-transform group-hover:translate-x-0.5"
				/>
			</span>
		</Link>
	);
}

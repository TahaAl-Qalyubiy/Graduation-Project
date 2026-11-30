import Button from "./Button";
import { CubeIcon } from "./icons";

export default function SopDocumentCard({ document, onEdit }) {
	const { name, uploadedAt, category, description } = document;

	return (
		<article className="flex h-full flex-col border border-(--border) bg-(--surface) p-4">
			<div className="flex items-start gap-3">
				<span className="mt-0.5 shrink-0 text-(--text)" aria-hidden="true">
					<CubeIcon size={22} />
				</span>

				<div className="min-w-0">
					<h3 className="truncate text-sm font-semibold text-(--text)">
						{name}
					</h3>

					<p className="mt-1 text-xs text-(--text2)">
						{uploadedAt} <span className="mx-1">•</span> {category}
					</p>
				</div>
			</div>

			<p className="mt-3 line-clamp-3 flex-1 text-sm text-(--text)">
				{description}
			</p>

			<Button
				variant="outline"
				className="mt-5 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
				aria-label={`Edit ${name}`}
				onClick={() => onEdit?.(document)}
			>
				Edit
			</Button>
		</article>
	);
}

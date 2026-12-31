import Button from "./Button";
import { CubeIcon, DocumentIcon } from "./icons";
import { formatFileSize, getSopStatusBadgeClasses } from "../utils/sopUtils";

export default function SopDocumentCard({ document, onEdit }) {
	const {
		title,
		code,
		status,
		statusLabel,
		displayDate,
		description,
		currentVersionLabel,
		versionsCount,
		fileName,
		fileSize,
	} = document;

	const displayTitle = title || code || "Untitled SOP";
	const metaParts = [displayDate, statusLabel].filter(Boolean);
	const canEdit = Boolean(code);

	return (
		<article className="flex h-full flex-col rounded-2xl border border-(--border) bg-(--surface) p-5 transition-colors hover:border-(--primary)/60">
			{/* Card Header */}
			<div className="flex items-start gap-3.5">
				<span
					className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--surface-2) text-(--text)"
					aria-hidden="true"
				>
					<CubeIcon size={20} />
				</span>

				<div className="min-w-0 flex-1">
					<h3
						className="truncate text-[15px] font-semibold text-(--text)"
						title={displayTitle}
					>
						{displayTitle}
					</h3>

					{metaParts.length > 0 && (
						<div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-(--text2)">
							{displayDate && <span>{displayDate}</span>}

							{displayDate && statusLabel && (
								<span aria-hidden="true">•</span>
							)}

							{statusLabel && (
								<span
									className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none ${getSopStatusBadgeClasses(status)}`}
								>
									{statusLabel}
								</span>
							)}
						</div>
					)}
				</div>
			</div>

			{/* Optional API Metadata Badges (code & version info) */}
			{(code || currentVersionLabel || (versionsCount !== null && versionsCount > 1)) && (
				<div className="mt-3 flex flex-wrap items-center gap-2">
					{code && (
						<span className="inline-flex max-w-full items-center truncate rounded-md border border-(--border) bg-(--bg) px-2 py-0.5 font-mono text-[11px] font-medium text-(--text2)">
							{code}
						</span>
					)}

					{currentVersionLabel && (
						<span className="inline-flex items-center rounded-full bg-(--surface-2) px-2.5 py-0.5 text-[11px] font-semibold text-(--text)">
							{currentVersionLabel}
						</span>
					)}

					{versionsCount !== null && versionsCount > 1 && (
						<span className="text-[11px] text-(--text2)">
							{versionsCount} versions
						</span>
					)}
				</div>
			)}

			{/* Optional Description & File Metadata (only rendered if returned by API) */}
			<div className="mt-3.5 flex-1 space-y-2.5">
				{description && (
					<p className="line-clamp-3 text-sm leading-relaxed text-(--text2)">
						{description}
					</p>
				)}

				{fileName && (
					<div className="flex items-center gap-1.5 text-xs text-(--text2)">
						<DocumentIcon size={14} className="shrink-0" />
						<span className="truncate" title={fileName}>
							{fileName}
						</span>
						{fileSize !== null && (
							<span className="shrink-0">({formatFileSize(fileSize)})</span>
						)}
					</div>
				)}
			</div>

			{/* Card Action */}
			<Button
				variant="outline"
				disabled={!canEdit}
				title={
					canEdit
						? `Edit ${displayTitle}`
						: "Editing requires an SOP code from the server"
				}
				className="mt-5 w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
				aria-label={`Edit ${displayTitle}`}
				onClick={() => onEdit?.(document)}
			>
				Edit
			</Button>
		</article>
	);
}

/**
 * Pill badge for account / assignment statuses.
 * Muted statuses use a dashed border without introducing new colors.
 */

const MUTED = ["disabled", "in progress"];

export default function StatusBadge({ status, size = "md" }) {
	const muted = MUTED.includes(String(status).toLowerCase());

	const sizing =
		size === "sm"
			? "px-2 py-0.5 text-xs"
			: "min-w-24 px-4 py-1 text-xs sm:text-sm";

	return (
		<span
			className={`
        inline-flex items-center justify-center
        whitespace-nowrap rounded-full
        bg-(--surface-2) text-(--text)
        ${sizing}
        ${
					muted
						? "border border-dashed border-(--border) text-(--text2)"
						: "border border-transparent"
				}
      `}
		>
			{status}
		</span>
	);
}

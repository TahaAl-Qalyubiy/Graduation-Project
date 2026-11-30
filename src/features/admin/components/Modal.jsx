import { useEffect, useId } from "react";
import { CloseIcon } from "./icons";

const widths = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-3xl",
};

export default function Modal({
	open,
	onClose,
	title,
	size = "md",
	showClose = true,
	children,
}) {
	const titleId = useId();

	// Handle Escape key and prevent background scrolling
	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				onClose?.();
			}
		};

		const previousOverflow = document.body.style.overflow;

		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [open, onClose]);

	if (!open) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4">
			{/* Backdrop */}
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-black/50"
				onMouseDown={onClose}
			/>

			{/* Modal Content */}
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby={title ? titleId : undefined}
				aria-label={!title ? "Dialog" : undefined}
				className={`
          relative my-auto w-full
          ${widths[size] ?? widths.md}
          rounded-lg border border-(--border)
          bg-(--elevated) text-(--text)
          shadow-(--shadow)
        `}
				onMouseDown={(event) => event.stopPropagation()}
			>
				{/* Header */}
				{(title || showClose) && (
					<div className="flex items-start justify-between gap-4 px-6 pt-5">
						{title ? (
							<h2 id={titleId} className="text-lg font-semibold text-(--text)">
								{title}
							</h2>
						) : (
							<span />
						)}

						{showClose && (
							<button
								type="button"
								onClick={onClose}
								aria-label="Close dialog"
								className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-(--border) text-(--text) transition-colors hover:bg-(--surface-2)"
							>
								<CloseIcon size={14} />
							</button>
						)}
					</div>
				)}

				{/* Body */}
				<div className="px-6 pt-4 pb-6">{children}</div>
			</div>
		</div>
	);
}

import Modal from "./Modal";
import { CheckCircleIcon } from "./icons";

export default function UploadSuccessDialog({
	open,
	onClose,
	message = "Document uploaded successfully!",
}) {
	return (
		<Modal open={open} onClose={onClose} size="sm">
			<div
				className="flex flex-col items-center gap-4 pt-2 pb-6 text-center"
				role="status"
				aria-live="polite"
			>
				<span
					className="flex h-12 w-12 items-center justify-center rounded-full bg-(--surface-2) text-(--primary)"
					aria-hidden="true"
				>
					<CheckCircleIcon size={26} />
				</span>

				<p className="text-base font-semibold text-(--text)">{message}</p>
			</div>
		</Modal>
	);
}

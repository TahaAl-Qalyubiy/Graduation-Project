import Modal from "./Modal";
import Button from "./Button";

/** Confirmation dialog (visual only). */
export default function ConfirmationDialog({
	open,
	onClose,
	onYes,
	onNo,
	message = "Are you sure?",
}) {
	return (
		<Modal open={open} onClose={onClose} size="sm" showClose={false}>
			<p className="pt-2 text-center text-base font-semibold text-(--text)">
				{message}
			</p>

			<div className="mt-6 flex items-center justify-center gap-6">
				<Button variant="pill" className="min-w-24" onClick={onYes ?? onClose}>
					Yes
				</Button>

				<Button
					variant="pillLight"
					className="min-w-24"
					onClick={onNo ?? onClose}
				>
					No
				</Button>
			</div>
		</Modal>
	);
}

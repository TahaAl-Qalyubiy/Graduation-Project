import Modal from "./Modal";
import { CheckCircleIcon } from "./icons";

export default function UploadSuccessDialog({ open, onClose }) {
	return (
		<Modal open={open} onClose={onClose} size="sm">
			<div
				className="flex flex-col items-center gap-3 pt-2 pb-8 text-center"
				role="status"
			>
				<CheckCircleIcon
					size={32}
					className="text-(--primary)"
					aria-hidden="true"
				/>

				<p className="text-base font-semibold text-(--text)">
					Document uploaded successfully!
				</p>
			</div>
		</Modal>
	);
}

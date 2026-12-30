import Modal from "./Modal";
import Button from "./Button";
import CircularProgress from "@mui/material/CircularProgress";

export default function ConfirmationDialog({
	open,
	onClose,
	onYes,
	onNo,
	title = "Are you sure?",
	message = "Are you sure?",
	description,
	errorMessage,
	isLoading = false,
}) {
	return (
		<Modal
			open={open}
			onClose={isLoading ? undefined : onClose}
			size="sm"
			showClose={false}
		>
			<div className="space-y-2 pt-2 text-center">
				<h3 className="text-base font-semibold text-(--text)">{title}</h3>

				{description && (
					<p className="text-sm text-(--text-muted)">{description}</p>
				)}

				{!description && message !== title && (
					<p className="text-sm text-(--text-muted)">{message}</p>
				)}
			</div>

			{errorMessage && (
				<div
					role="alert"
					className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-600"
				>
					{errorMessage}
				</div>
			)}

			<div className="mt-6 flex items-center justify-center gap-4">
				<Button
					variant="pill"
					className="min-w-24"
					disabled={isLoading}
					onClick={onYes}
				>
					{isLoading ? (
						<CircularProgress
							size={18}
							thickness={5}
							sx={{ color: "var(--text)" }}
						/>
					) : (
						"Yes"
					)}
				</Button>

				<Button
					variant="pillLight"
					className="min-w-24"
					disabled={isLoading}
					onClick={onNo}
				>
					No
				</Button>
			</div>
		</Modal>
	);
}

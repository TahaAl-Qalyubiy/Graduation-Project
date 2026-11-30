import Modal from "./Modal";
import Button from "./Button";
import { FileUploadIcon, ChevronDownIcon } from "./icons";
import { sopStatusOptions } from "../data/placeholderData";

/**
 * Upload New SOP modal (visual only — no file handling or validation).
 * `onUpload` lets the page switch to the success dialog.
 */
export default function UploadSopModal({ open, onClose, onUpload }) {
	return (
		<Modal
			open={open}
			onClose={onClose}
			title="Upload New SOP Document"
			size="lg"
		>
			<form
				onSubmit={(e) => e.preventDefault()}
				className="mx-auto w-full max-w-sm py-2"
			>
				{/* Document name */}
				<label className="block">
					<span className="mb-2 block text-sm text-(--text)">
						Document name
					</span>

					<input
						type="text"
						className="w-full border border-(--border) bg-(--bg) px-3 py-2 text-sm text-(--text) outline-none focus:border-(--primary)"
					/>
				</label>

				{/* Drag & drop area */}
				<div className="mt-3 flex flex-col items-center justify-center gap-3 border border-dashed border-(--border) bg-(--surface-2) px-4 py-6 text-center">
					<FileUploadIcon
						size={28}
						className="text-(--text)"
						aria-hidden="true"
					/>

					<p className="text-sm font-semibold text-(--text) sm:text-base">
						Drag &amp; drop your file here or
					</p>

					<label className="cursor-pointer rounded-md border border-(--border) bg-(--surface) px-3 py-1.5 text-sm font-semibold text-(--text) hover:bg-(--bg2) focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--primary)">
						choose file
						<input
							type="file"
							className="sr-only"
							aria-label="Choose SOP document"
						/>
					</label>
				</div>

				{/* Status dropdown */}
				<label className="mt-3 block">
					<span className="mb-1 block text-sm text-(--text)">Status</span>

					<div className="relative">
						<select
							defaultValue=""
							className="w-full appearance-none border border-(--border) bg-(--bg) px-3 py-2 pr-10 text-sm text-(--text) outline-none focus:border-(--primary)"
						>
							<option value="" disabled hidden />
							{sopStatusOptions.map((opt) => (
								<option key={opt} value={opt}>
									{opt}
								</option>
							))}
						</select>

						<ChevronDownIcon
							size={20}
							className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-(--text)"
						/>
					</div>
				</label>

				{/* Actions */}
				<div className="mt-12 flex items-center justify-between gap-4">
					<Button
						type="button"
						variant="pill"
						className="min-w-28"
						onClick={onUpload}
					>
						Upload
					</Button>

					<Button
						type="button"
						variant="pillLight"
						className="min-w-28"
						onClick={onClose}
					>
						Cancel
					</Button>
				</div>
			</form>
		</Modal>
	);
}

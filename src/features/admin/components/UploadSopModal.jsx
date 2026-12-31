import { useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";

import Modal from "./Modal";
import Button from "./Button";
import SopFileDropzone from "./SopFileDropzone";
import { ChevronDownIcon } from "./icons";

import { useCreateSop } from "../hooks/useCreateSop";
import { getApiErrorMessage } from "../../../utils/apiError";
import {
	DEFAULT_SOP_STATUS,
	SOP_STATUS_OPTIONS,
	validateSopFile,
} from "../utils/sopUtils";

function UploadSopForm({ createSopMutation, onClose, onSuccess }) {
	const [title, setTitle] = useState("");
	const [code, setCode] = useState("");
	const [status, setStatus] = useState(DEFAULT_SOP_STATUS);
	const [selectedFile, setSelectedFile] = useState(null);

	const [titleError, setTitleError] = useState("");
	const [fileError, setFileError] = useState("");
	const [apiError, setApiError] = useState("");

	const isUploading = createSopMutation.isPending;

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (isUploading) return;

		setApiError("");

		const trimmedTitle = title.trim();
		const trimmedCode = code.trim();
		let hasValidationError = false;

		if (!trimmedTitle) {
			setTitleError("Document title is required.");
			hasValidationError = true;
		} else {
			setTitleError("");
		}

		const fileCheck = validateSopFile(selectedFile);
		if (!fileCheck.valid) {
			setFileError(fileCheck.error);
			hasValidationError = true;
		} else {
			setFileError("");
		}

		if (hasValidationError) return;

		const formData = new FormData();
		formData.append("file", selectedFile);
		formData.append("title", trimmedTitle);

		if (trimmedCode) {
			formData.append("code", trimmedCode);
		}

		if (status) {
			formData.append("status", status);
		}

		try {
			await createSopMutation.mutateAsync(formData);
			onSuccess?.();
		} catch (error) {
			setApiError(getApiErrorMessage(error));
		}
	};

	return (
		<form onSubmit={handleSubmit} noValidate className="space-y-4 pt-1">
			{apiError && (
				<div
					role="alert"
					className="rounded-lg border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-500"
				>
					{apiError}
				</div>
			)}

			{/* Document title */}
			<label className="block">
				<span className="mb-1.5 block text-sm font-medium text-(--text)">
					Document name <span className="text-red-500">*</span>
				</span>

				<input
					type="text"
					value={title}
					disabled={isUploading}
					onChange={(event) => {
						setTitle(event.target.value);
						if (titleError) setTitleError("");
						if (apiError) setApiError("");
					}}
					placeholder="e.g. Refund & Escalation Policy"
					className={`w-full rounded-lg border bg-(--bg) px-3.5 py-2.5 text-sm text-(--text) outline-none transition-colors placeholder:text-(--text2) disabled:cursor-not-allowed disabled:opacity-60 ${
						titleError
							? "border-red-500/70 focus:border-red-500"
							: "border-(--border) focus:border-(--primary)"
					}`}
				/>

				{titleError && (
					<p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
						{titleError}
					</p>
				)}
			</label>

			{/* File dropzone */}
			<div>
				<span className="mb-1.5 block text-sm font-medium text-(--text)">
					Document file <span className="text-red-500">*</span>
				</span>

				<SopFileDropzone
					file={selectedFile}
					disabled={isUploading}
					error={fileError}
					onValidationError={(msg) => setFileError(msg)}
					onFileSelect={(file) => {
						setSelectedFile(file);
						setFileError("");
						if (apiError) setApiError("");
					}}
					onFileClear={() => setSelectedFile(null)}
				/>
			</div>

			{/* Optional SOP Code & Status */}
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<label className="block">
					<span className="mb-1.5 block text-sm font-medium text-(--text)">
						Status
					</span>

					<div className="relative">
						<select
							value={status}
							disabled={isUploading}
							onChange={(event) => {
								setStatus(event.target.value);
								if (apiError) setApiError("");
							}}
							className="w-full appearance-none rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 pr-10 text-sm text-(--text) outline-none transition-colors focus:border-(--primary) disabled:cursor-not-allowed disabled:opacity-60"
						>
							{SOP_STATUS_OPTIONS.map((opt) => (
								<option key={opt.value} value={opt.value}>
									{opt.label}
								</option>
							))}
						</select>

						<ChevronDownIcon
							size={18}
							className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-(--text2)"
						/>
					</div>
				</label>

				<label className="block">
					<span className="mb-1.5 block text-sm font-medium text-(--text)">
						Document code{" "}
						<span className="text-xs font-normal text-(--text2)">
							(optional)
						</span>
					</span>

					<input
						type="text"
						value={code}
						disabled={isUploading}
						onChange={(event) => {
							setCode(event.target.value);
							if (apiError) setApiError("");
						}}
						placeholder="e.g. SOP-REFUND-01"
						className="w-full rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 text-sm text-(--text) outline-none transition-colors placeholder:text-(--text2) focus:border-(--primary) disabled:cursor-not-allowed disabled:opacity-60"
					/>
				</label>
			</div>

			{/* Actions */}
			<div className="flex items-center justify-center gap-3 pt-4">
				<Button
					type="submit"
					variant="pillPrimary"
					className="min-w-30"
					disabled={isUploading}
				>
					{isUploading ? (
						<>
							<CircularProgress
								size={16}
								thickness={5}
								sx={{ color: "var(--btn-primary-text)" }}
							/>
							Uploading...
						</>
					) : (
						"Upload"
					)}
				</Button>

				<Button
					type="button"
					variant="pillLight"
					className="min-w-30"
					disabled={isUploading}
					onClick={onClose}
				>
					Cancel
				</Button>
			</div>
		</form>
	);
}

export default function UploadSopModal({ open, onClose, onSuccess }) {
	const createSopMutation = useCreateSop();
	const isUploading = createSopMutation.isPending;

	return (
		<Modal
			open={open}
			onClose={isUploading ? undefined : onClose}
			title="Upload New SOP Document"
			size="md"
			showClose={!isUploading}
		>
			{open && (
				<UploadSopForm
					createSopMutation={createSopMutation}
					onClose={onClose}
					onSuccess={onSuccess}
				/>
			)}
		</Modal>
	);
}

import { useMemo, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";

import Modal from "./Modal";
import Button from "./Button";
import SopFileDropzone from "./SopFileDropzone";
import { ChevronDownIcon, DocumentIcon } from "./icons";

import { useUpdateSop } from "../hooks/useUpdateSop";
import { getApiErrorMessage } from "../../../utils/apiError";
import {
	DEFAULT_SOP_STATUS,
	SOP_STATUS_OPTIONS,
	extractSopFromMutationResponse,
	formatFileSize,
	formatSopStatus,
	getSopStatusBadgeClasses,
	validateSopFile,
} from "../utils/sopUtils";

function EditSopForm({ sopData, updateSopMutation, onClose, onSuccess }) {
	const initialTitle = sopData.title ?? "";
	const initialStatus = sopData.status ?? DEFAULT_SOP_STATUS;

	const [title, setTitle] = useState(initialTitle);
	const [status, setStatus] = useState(initialStatus);
	const [replacementFile, setReplacementFile] = useState(null);

	const [titleError, setTitleError] = useState("");
	const [fileError, setFileError] = useState("");
	const [apiError, setApiError] = useState("");

	const isUpdating = updateSopMutation.isPending;

	// Ensure any backend-provided status value remains selectable
	const statusOptions = useMemo(() => {
		const hasInitial = SOP_STATUS_OPTIONS.some(
			(opt) => opt.value === initialStatus,
		);
		if (hasInitial || !initialStatus) return SOP_STATUS_OPTIONS;
		return [
			...SOP_STATUS_OPTIONS,
			{
				value: initialStatus,
				label: formatSopStatus(initialStatus) ?? initialStatus,
			},
		];
	}, [initialStatus]);

	const trimmedTitle = title.trim();
	const titleChanged = trimmedTitle !== initialTitle.trim();
	const statusChanged = status !== initialStatus;
	const fileChanged = Boolean(replacementFile);
	const hasChanges = titleChanged || statusChanged || fileChanged;

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (isUpdating || !hasChanges) return;

		setApiError("");

		if (!sopData.code) {
			setApiError("Cannot update this SOP because its code is missing.");
			return;
		}

		let hasValidationError = false;

		if (titleChanged && !trimmedTitle) {
			setTitleError("Document title cannot be empty.");
			hasValidationError = true;
		} else {
			setTitleError("");
		}

		if (replacementFile) {
			const fileCheck = validateSopFile(replacementFile);
			if (!fileCheck.valid) {
				setFileError(fileCheck.error);
				hasValidationError = true;
			} else {
				setFileError("");
			}
		}

		if (hasValidationError) return;

		// Only append fields that have actually changed
		const formData = new FormData();
		if (titleChanged) {
			formData.append("title", trimmedTitle);
		}
		if (statusChanged) {
			formData.append("status", status);
		}
		if (fileChanged && replacementFile) {
			formData.append("file", replacementFile);
		}

		try {
			const result = await updateSopMutation.mutateAsync({
				code: sopData.code,
				formData,
			});
			const updatedSop = extractSopFromMutationResponse(result);
			onSuccess?.({ fileReplaced: fileChanged, updatedSop });
		} catch (error) {
			setApiError(getApiErrorMessage(error));
		}
	};

	const hasMetadata = Boolean(
		sopData.code ||
			sopData.statusLabel ||
			sopData.currentVersionLabel ||
			sopData.fileName ||
			sopData.updatedAt ||
			sopData.createdAt,
	);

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

			{/* Current document summary metadata (only renders returned API fields) */}
			{hasMetadata && (
				<div className="rounded-xl border border-(--border) bg-(--bg) px-3.5 py-3 text-xs">
					<div className="flex flex-wrap items-center gap-2">
						{sopData.code && (
							<span className="inline-flex items-center rounded-md border border-(--border) bg-(--surface) px-2 py-0.5 font-mono font-medium text-(--text)">
								{sopData.code}
							</span>
						)}

						{sopData.statusLabel && (
							<span
								className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getSopStatusBadgeClasses(sopData.status)}`}
							>
								{sopData.statusLabel}
							</span>
						)}

						{sopData.currentVersionLabel && (
							<span className="inline-flex items-center rounded-full bg-(--surface-2) px-2.5 py-0.5 font-semibold text-(--text)">
								Current: {sopData.currentVersionLabel}
							</span>
						)}

						{sopData.versionsCount !== null && sopData.versionsCount > 1 && (
							<span className="text-(--text2)">
								{sopData.versionsCount} versions
							</span>
						)}
					</div>

					{(sopData.fileName || sopData.updatedAt || sopData.createdAt) && (
						<div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-(--text2)">
							{sopData.fileName && (
								<span className="inline-flex min-w-0 items-center gap-1.5">
									<DocumentIcon size={14} className="shrink-0" />
									<span className="truncate font-medium text-(--text)">
										{sopData.fileName}
									</span>
									{sopData.fileSize !== null && (
										<span>({formatFileSize(sopData.fileSize)})</span>
									)}
								</span>
							)}

							{sopData.updatedAt && <span>Updated {sopData.updatedAt}</span>}
							{!sopData.updatedAt && sopData.createdAt && (
								<span>Created {sopData.createdAt}</span>
							)}
						</div>
					)}
				</div>
			)}

			{/* Document title */}
			<label className="block">
				<span className="mb-1.5 block text-sm font-medium text-(--text)">
					Document name
				</span>

				<input
					type="text"
					value={title}
					disabled={isUpdating}
					onChange={(event) => {
						setTitle(event.target.value);
						if (titleError) setTitleError("");
						if (apiError) setApiError("");
					}}
					placeholder="Enter SOP document title"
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

			{/* Status */}
			<label className="block">
				<span className="mb-1.5 block text-sm font-medium text-(--text)">
					Status
				</span>

				<div className="relative">
					<select
						value={status}
						disabled={isUpdating}
						onChange={(event) => {
							setStatus(event.target.value);
							if (apiError) setApiError("");
						}}
						className="w-full appearance-none rounded-lg border border-(--border) bg-(--bg) px-3.5 py-2.5 pr-10 text-sm text-(--text) outline-none transition-colors focus:border-(--primary) disabled:cursor-not-allowed disabled:opacity-60"
					>
						{statusOptions.map((opt) => (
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

			{/* Replace document file (creates a new version) */}
			<div>
				<div className="mb-1.5 flex items-baseline justify-between gap-2">
					<span className="text-sm font-medium text-(--text)">
						Replace document file{" "}
						<span className="text-xs font-normal text-(--text2)">
							(optional)
						</span>
					</span>
				</div>

				<SopFileDropzone
					file={replacementFile}
					disabled={isUpdating}
					error={fileError}
					promptText="Drag & drop a new version file here or"
					helperText="Uploading a new file creates a new SOP version without overwriting previous versions • .txt, .md, .pdf, .docx (max 10 MB)"
					onValidationError={(msg) => setFileError(msg)}
					onFileSelect={(file) => {
						setReplacementFile(file);
						setFileError("");
						if (apiError) setApiError("");
					}}
					onFileClear={() => setReplacementFile(null)}
				/>
			</div>

			{/* Version history (rendered only when API returns versions array) */}
			{sopData.versions.length > 0 && (
				<div className="rounded-xl border border-(--border) bg-(--bg) p-3.5">
					<div className="mb-2 flex items-center justify-between">
						<p className="text-xs font-semibold tracking-wider text-(--text2) uppercase">
							Version History
						</p>
						<span className="text-xs text-(--text2)">
							{sopData.versions.length}{" "}
							{sopData.versions.length === 1 ? "version" : "versions"}
						</span>
					</div>

					<ul className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
						{sopData.versions.map((ver) => (
							<li
								key={ver.id}
								className={`rounded-lg border px-3 py-2 text-xs ${
									ver.isCurrent
										? "border-(--primary) bg-(--surface-2)/70"
										: "border-(--border) bg-(--surface)"
								}`}
							>
								<div className="flex items-center justify-between gap-2">
									<div className="flex min-w-0 items-center gap-2">
										<span className="font-semibold text-(--text)">
											{ver.versionLabel}
										</span>

										{ver.isCurrent && (
											<span className="rounded-full bg-(--btn-primary-bg) px-2 py-0.5 text-[10px] font-semibold text-(--btn-primary-text)">
												Current
											</span>
										)}

										{ver.statusLabel && (
											<span
												className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none ${getSopStatusBadgeClasses(ver.status)}`}
											>
												{ver.statusLabel}
											</span>
										)}
									</div>

									<div className="flex shrink-0 items-center gap-2 text-(--text2)">
										{ver.fileSize !== null && (
											<span>{formatFileSize(ver.fileSize)}</span>
										)}
										{ver.createdAt && <span>{ver.createdAt}</span>}
									</div>
								</div>

								{(ver.title && ver.title !== sopData.title) || ver.fileName ? (
									<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-(--text2)">
										{ver.title && ver.title !== sopData.title && (
											<span className="truncate font-medium text-(--text)">
												{ver.title}
											</span>
										)}
										{ver.fileName && (
											<span className="truncate" title={ver.fileName}>
												{ver.fileName}
											</span>
										)}
									</div>
								) : null}
							</li>
						))}
					</ul>
				</div>
			)}

			{/* Actions */}
			<div className="flex items-center justify-center gap-3 pt-4">
				<Button
					type="submit"
					variant="pillPrimary"
					className="min-w-32"
					disabled={isUpdating || !hasChanges || !sopData.code}
				>
					{isUpdating ? (
						<>
							<CircularProgress
								size={16}
								thickness={5}
								sx={{ color: "var(--btn-primary-text)" }}
							/>
							Saving...
						</>
					) : fileChanged ? (
						"Upload New Version"
					) : (
						"Save Changes"
					)}
				</Button>

				<Button
					type="button"
					variant="pillLight"
					className="min-w-28"
					disabled={isUpdating}
					onClick={onClose}
				>
					Cancel
				</Button>
			</div>
		</form>
	);
}

export default function EditSopModal({ open, sop, onClose, onSuccess }) {
	const updateSopMutation = useUpdateSop();
	const isUpdating = updateSopMutation.isPending;

	return (
		<Modal
			open={open}
			onClose={isUpdating ? undefined : onClose}
			title="Edit SOP Document"
			size="md"
			showClose={!isUpdating}
		>
			{open && sop && (
				<EditSopForm
					key={`${sop.id ?? ""}-${sop.code ?? ""}-${sop.currentVersionLabel ?? ""}-${sop.title ?? ""}-${sop.status ?? ""}-${sop.updatedAt ?? ""}`}
					sopData={sop}
					updateSopMutation={updateSopMutation}
					onClose={onClose}
					onSuccess={onSuccess}
				/>
			)}
		</Modal>
	);
}

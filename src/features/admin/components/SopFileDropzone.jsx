import { useRef, useState } from "react";
import { CloseIcon, DocumentIcon, FileUploadIcon } from "./icons";
import {
	SOP_ACCEPT_ATTR,
	formatFileSize,
	validateSopFile,
} from "../utils/sopUtils";

export default function SopFileDropzone({
	file,
	onFileSelect,
	onFileClear,
	error = "",
	onValidationError,
	disabled = false,
	promptText = "Drag & drop your file here or",
	helperText = "Allowed: .txt, .md, .pdf, .docx • Max 10 MB",
}) {
	const inputRef = useRef(null);
	const dragCounterRef = useRef(0);
	const [isDragging, setIsDragging] = useState(false);

	const handlePickedFile = (candidate) => {
		if (!candidate || disabled) return;

		const result = validateSopFile(candidate);
		if (!result.valid) {
			onValidationError?.(result.error);
			if (inputRef.current) {
				inputRef.current.value = "";
			}
			return;
		}

		onValidationError?.("");
		onFileSelect?.(candidate);
	};

	const handleInputChange = (event) => {
		const picked = event.target.files?.[0];
		if (picked) {
			handlePickedFile(picked);
		}
		// Reset input so re-selecting the same file still fires onChange
		event.target.value = "";
	};

	const handleDragEnter = (event) => {
		event.preventDefault();
		event.stopPropagation();
		if (disabled) return;
		dragCounterRef.current += 1;
		setIsDragging(true);
	};

	const handleDragOver = (event) => {
		event.preventDefault();
		event.stopPropagation();
	};

	const handleDragLeave = (event) => {
		event.preventDefault();
		event.stopPropagation();
		dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
		if (dragCounterRef.current === 0) {
			setIsDragging(false);
		}
	};

	const handleDrop = (event) => {
		event.preventDefault();
		event.stopPropagation();
		dragCounterRef.current = 0;
		setIsDragging(false);

		if (disabled) return;
		const dropped = event.dataTransfer?.files?.[0];
		if (dropped) {
			handlePickedFile(dropped);
		}
	};

	const handleRemove = () => {
		if (disabled) return;
		if (inputRef.current) {
			inputRef.current.value = "";
		}
		onValidationError?.("");
		onFileClear?.();
	};

	const openPicker = () => {
		if (disabled) return;
		inputRef.current?.click();
	};

	return (
		<div>
			<input
				ref={inputRef}
				type="file"
				accept={SOP_ACCEPT_ATTR}
				disabled={disabled}
				onChange={handleInputChange}
				className="sr-only"
				aria-label="Choose SOP document file"
			/>

			<div
				onDragEnter={handleDragEnter}
				onDragOver={handleDragOver}
				onDragLeave={handleDragLeave}
				onDrop={handleDrop}
				className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors ${
					disabled ? "cursor-not-allowed opacity-60" : ""
				} ${
					error
						? "border-red-500/60 bg-red-500/5"
						: isDragging
							? "border-(--primary) bg-(--surface-2)"
							: "border-(--border) bg-(--surface-2)/60"
				}`}
			>
				{file ? (
					<div className="w-full space-y-3">
						<div className="flex items-center gap-3 rounded-lg border border-(--border) bg-(--surface) px-3.5 py-3 text-left">
							<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--surface-2) text-(--text)">
								<DocumentIcon size={18} />
							</span>

							<div className="min-w-0 flex-1">
								<p
									className="truncate text-sm font-medium text-(--text)"
									title={file.name}
								>
									{file.name}
								</p>
								<p className="mt-0.5 text-xs text-(--text2)">
									{formatFileSize(file.size)}
								</p>
							</div>

							<button
								type="button"
								disabled={disabled}
								onClick={handleRemove}
								aria-label="Remove selected file"
								className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-(--border) text-(--text2) transition-colors hover:bg-(--surface-2) hover:text-(--text) disabled:cursor-not-allowed disabled:opacity-50"
							>
								<CloseIcon size={14} />
							</button>
						</div>

						<div className="flex items-center justify-center gap-3">
							<button
								type="button"
								disabled={disabled}
								onClick={openPicker}
								className="cursor-pointer rounded-md border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-semibold text-(--text) transition-colors hover:bg-(--bg2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) disabled:cursor-not-allowed disabled:opacity-50"
							>
								Replace file
							</button>

							<button
								type="button"
								disabled={disabled}
								onClick={handleRemove}
								className="cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium text-(--text2) transition-colors hover:bg-(--surface) hover:text-(--text) disabled:cursor-not-allowed disabled:opacity-50"
							>
								Remove
							</button>
						</div>
					</div>
				) : (
					<div className="flex flex-col items-center gap-2.5">
						<span className="flex h-10 w-10 items-center justify-center rounded-lg bg-(--surface) text-(--text) shadow-xs">
							<FileUploadIcon size={20} />
						</span>

						<p className="text-sm font-semibold text-(--text)">{promptText}</p>

						<button
							type="button"
							disabled={disabled}
							onClick={openPicker}
							className="cursor-pointer rounded-md border border-(--border) bg-(--surface) px-3.5 py-1.5 text-xs font-semibold text-(--text) shadow-xs transition-colors hover:bg-(--bg2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) disabled:cursor-not-allowed disabled:opacity-50"
						>
							choose file
						</button>

						<p className="text-xs text-(--text2)">{helperText}</p>
					</div>
				)}
			</div>

			{error && (
				<p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
					{error}
				</p>
			)}
		</div>
	);
}

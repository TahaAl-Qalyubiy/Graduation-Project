export const ALLOWED_SOP_EXTENSIONS = [".txt", ".md", ".pdf", ".docx"];

export const SOP_ACCEPT_ATTR = ALLOWED_SOP_EXTENSIONS.join(",");

export const MAX_SOP_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const DEFAULT_SOP_STATUS = "draft";

export const SOP_STATUS_OPTIONS = [
	{ value: "draft", label: "Draft" },
	{ value: "approved", label: "Approved" },
	{ value: "retired", label: "Retired" },
];

export const SOP_STATUS_FILTER_OPTIONS = [
	{ value: "all", label: "All" },
	...SOP_STATUS_OPTIONS,
];

export const SOP_LIBRARY_DESCRIPTION =
	"Manage standard operating procedures used to power customer service training scenarios.";

export function getFileExtension(fileName = "") {
	const lastDot = fileName.lastIndexOf(".");
	if (lastDot === -1) return "";
	return fileName.slice(lastDot).toLowerCase();
}

export function validateSopFile(file) {
	if (!file) {
		return { valid: false, error: "Please select a document file to upload." };
	}

	const ext = getFileExtension(file.name);
	if (!ALLOWED_SOP_EXTENSIONS.includes(ext)) {
		return {
			valid: false,
			error: `Unsupported file type. Allowed formats: ${ALLOWED_SOP_EXTENSIONS.join(", ")}.`,
		};
	}

	if (file.size === 0) {
		return {
			valid: false,
			error: "The selected file is empty. Please choose a valid document.",
		};
	}

	if (file.size > MAX_SOP_FILE_SIZE_BYTES) {
		return {
			valid: false,
			error: "File size exceeds the 10 MB limit.",
		};
	}

	return { valid: true, error: "" };
}

export function formatFileSize(bytes) {
	if (typeof bytes !== "number" || Number.isNaN(bytes) || bytes < 0) {
		return "";
	}

	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatSopDate(value) {
	if (!value) return null;

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return null;

	return new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
	}).format(date);
}

export function formatSopStatus(status) {
	if (typeof status !== "string" || !status.trim()) return null;

	const normalized = status.trim().toLowerCase();
	if (normalized === "draft") return "Draft";
	if (normalized === "approved") return "Approved";
	if (normalized === "retired") return "Retired";

	return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function getSopStatusBadgeClasses(status) {
	const normalized =
		typeof status === "string" ? status.trim().toLowerCase() : "";

	switch (normalized) {
		case "approved":
			return "border-(--status-approved-border) bg-(--status-approved-bg) text-(--status-approved-text)";
		case "draft":
			return "border-(--status-draft-border) bg-(--status-draft-bg) text-(--status-draft-text)";
		case "retired":
			return "border-(--status-retired-border) bg-(--status-retired-bg) text-(--status-retired-text)";
		default:
			return "border-(--border) bg-(--surface-2) text-(--text2)";
	}
}

export function parseVersionNumber(value) {
	if (typeof value === "number" && Number.isFinite(value)) {
		return value;
	}

	if (typeof value === "string") {
		const match = value.trim().match(/^v?(\d+(?:\.\d+)?)$/i);
		if (match) {
			const parsed = Number(match[1]);
			if (Number.isFinite(parsed)) return parsed;
		}
	}

	return null;
}

export function formatVersionLabel(value) {
	if (value === null || value === undefined || value === "") return null;

	if (typeof value === "number") {
		return `v${value}`;
	}

	if (typeof value === "string") {
		const trimmed = value.trim();
		if (!trimmed) return null;
		return /^v\d/i.test(trimmed) ? trimmed : `v${trimmed}`;
	}

	return null;
}

export function extractSopFromMutationResponse(response) {
	if (!response || typeof response !== "object") return null;

	const rawData = response.data ?? response;
	if (!rawData || typeof rawData !== "object" || Array.isArray(rawData)) {
		return null;
	}

	const candidate =
		rawData.sop && typeof rawData.sop === "object"
			? rawData.sop
			: rawData.document && typeof rawData.document === "object"
				? rawData.document
				: rawData;

	return getSopDisplayData(candidate);
}

export function extractSopsPayload(response) {
	if (!response) {
		return { items: [], total: null };
	}

	const rawData = response.data;

	if (Array.isArray(rawData)) {
		const total =
			typeof response.total === "number"
				? response.total
				: typeof response.meta?.total === "number"
					? response.meta.total
					: typeof response.pagination?.total === "number"
						? response.pagination.total
						: null;

		return { items: rawData, total };
	}

	if (rawData && typeof rawData === "object") {
		const list = Array.isArray(rawData.sops)
			? rawData.sops
			: Array.isArray(rawData.items)
				? rawData.items
				: Array.isArray(rawData.documents)
					? rawData.documents
					: [];

		const total =
			typeof rawData.total === "number"
				? rawData.total
				: typeof rawData.count === "number"
					? rawData.count
					: typeof rawData.pagination?.total === "number"
						? rawData.pagination.total
						: null;

		return { items: list, total };
	}

	return { items: [], total: null };
}

function normalizeVersionItem(item, index, currentVersionRaw) {
	if (!item || typeof item !== "object") {
		const label = formatVersionLabel(item);
		if (!label) return null;
		return {
			id: `version-${index}`,
			versionNumber: parseVersionNumber(item),
			versionLabel: label,
			isCurrent:
				currentVersionRaw !== null &&
				currentVersionRaw !== undefined &&
				String(item) === String(currentVersionRaw),
			title: null,
			fileName: null,
			fileSize: null,
			createdAt: null,
			createdAtTimestamp: null,
			status: null,
			statusLabel: null,
		};
	}

	const rawVersion =
		item.version_number ??
		item.versionNumber ??
		item.version ??
		item.number ??
		null;

	const isExplicitCurrent = Boolean(
		item.is_current ?? item.isCurrent ?? item.current ?? false,
	);
	const matchesCurrent =
		currentVersionRaw !== null &&
		currentVersionRaw !== undefined &&
		rawVersion !== null &&
		String(rawVersion) === String(currentVersionRaw);

	const rawDate =
		item.created_at ?? item.createdAt ?? item.uploaded_at ?? item.uploadedAt;
	const parsedTime = rawDate ? Date.parse(rawDate) : Number.NaN;
	const rawStatus =
		typeof item.status === "string" && item.status.trim()
			? item.status.trim().toLowerCase()
			: null;

	return {
		id: item.id ?? item._id ?? rawVersion ?? `version-${index}`,
		versionNumber: parseVersionNumber(rawVersion),
		versionLabel: formatVersionLabel(rawVersion) ?? `Version ${index + 1}`,
		isCurrent: isExplicitCurrent || matchesCurrent,
		title:
			typeof item.title === "string" && item.title.trim()
				? item.title.trim()
				: typeof item.name === "string" && item.name.trim()
					? item.name.trim()
					: null,
		fileName:
			item.file_name ??
			item.fileName ??
			item.original_filename ??
			item.originalFilename ??
			item.original_name ??
			item.originalName ??
			item.filename ??
			null,
		fileSize:
			typeof item.file_size === "number"
				? item.file_size
				: typeof item.fileSize === "number"
					? item.fileSize
					: typeof item.size === "number"
						? item.size
						: null,
		createdAt: formatSopDate(rawDate),
		createdAtTimestamp: Number.isNaN(parsedTime) ? null : parsedTime,
		status: rawStatus,
		statusLabel: formatSopStatus(rawStatus),
	};
}

export function getSopDisplayData(sop) {
	if (!sop || typeof sop !== "object") {
		return null;
	}

	const currentVersionObj =
		sop.current_version && typeof sop.current_version === "object"
			? sop.current_version
			: sop.currentVersion && typeof sop.currentVersion === "object"
				? sop.currentVersion
				: null;

	const rawCurrentVersion =
		(typeof sop.current_version === "number" ||
		typeof sop.current_version === "string"
			? sop.current_version
			: null) ??
		(typeof sop.currentVersion === "number" ||
		typeof sop.currentVersion === "string"
			? sop.currentVersion
			: null) ??
		currentVersionObj?.version_number ??
		currentVersionObj?.versionNumber ??
		currentVersionObj?.version ??
		sop.version_number ??
		sop.versionNumber ??
		sop.version ??
		sop.latest_version ??
		sop.latestVersion ??
		null;

	const versions = Array.isArray(sop.versions)
		? sop.versions
				.map((item, idx) => normalizeVersionItem(item, idx, rawCurrentVersion))
				.filter(Boolean)
		: [];

	const currentVersionFromList = versions.find((v) => v.isCurrent) ?? null;

	const currentVersionLabel =
		formatVersionLabel(rawCurrentVersion) ??
		currentVersionFromList?.versionLabel ??
		null;

	const versionsCount =
		typeof sop.versions_count === "number"
			? sop.versions_count
			: typeof sop.versionsCount === "number"
				? sop.versionsCount
				: typeof sop.version_count === "number"
					? sop.version_count
					: typeof sop.versionCount === "number"
						? sop.versionCount
						: versions.length > 0
							? versions.length
							: null;

	const rawCreatedAt = sop.created_at ?? sop.createdAt ?? null;
	const rawUpdatedAt = sop.updated_at ?? sop.updatedAt ?? null;
	const createdAt = formatSopDate(rawCreatedAt);
	const updatedAt = formatSopDate(rawUpdatedAt);
	const sortTimestampRaw = rawUpdatedAt ?? rawCreatedAt;
	const sortTimestamp = sortTimestampRaw
		? Date.parse(sortTimestampRaw)
		: Number.NaN;

	const rawStatus =
		typeof sop.status === "string" && sop.status.trim()
			? sop.status.trim().toLowerCase()
			: null;

	const fileName =
		sop.file_name ??
		sop.fileName ??
		sop.original_filename ??
		sop.originalFilename ??
		sop.original_name ??
		sop.originalName ??
		sop.filename ??
		currentVersionObj?.file_name ??
		currentVersionObj?.fileName ??
		currentVersionObj?.original_filename ??
		currentVersionObj?.originalFilename ??
		currentVersionObj?.original_name ??
		currentVersionObj?.filename ??
		currentVersionFromList?.fileName ??
		null;

	const fileSize =
		typeof sop.file_size === "number"
			? sop.file_size
			: typeof sop.fileSize === "number"
				? sop.fileSize
				: typeof sop.size === "number"
					? sop.size
					: typeof currentVersionObj?.file_size === "number"
						? currentVersionObj.file_size
						: typeof currentVersionObj?.size === "number"
							? currentVersionObj.size
							: currentVersionFromList?.fileSize ?? null;

	return {
		id: sop.id ?? sop._id ?? sop.code ?? sop.title,
		code: typeof sop.code === "string" && sop.code.trim() ? sop.code.trim() : null,
		title:
			typeof sop.title === "string" && sop.title.trim()
				? sop.title.trim()
				: typeof sop.name === "string" && sop.name.trim()
					? sop.name.trim()
					: null,
		status: rawStatus,
		statusLabel: formatSopStatus(rawStatus),
		description:
			typeof sop.description === "string" && sop.description.trim()
				? sop.description.trim()
				: typeof sop.summary === "string" && sop.summary.trim()
					? sop.summary.trim()
					: null,
		createdAt,
		updatedAt,
		displayDate: updatedAt || createdAt,
		sortTimestamp: Number.isNaN(sortTimestamp) ? null : sortTimestamp,
		currentVersionNumber:
			parseVersionNumber(rawCurrentVersion) ??
			currentVersionFromList?.versionNumber ??
			null,
		currentVersionLabel,
		versions,
		versionsCount,
		fileName,
		fileSize,
		raw: sop,
	};
}

function compareSopVersionsDesc(a, b) {
	if (a.currentVersionNumber !== null && b.currentVersionNumber !== null) {
		if (b.currentVersionNumber !== a.currentVersionNumber) {
			return b.currentVersionNumber - a.currentVersionNumber;
		}
	} else if (a.currentVersionNumber !== null) {
		return -1;
	} else if (b.currentVersionNumber !== null) {
		return 1;
	}

	if (a.sortTimestamp !== null && b.sortTimestamp !== null) {
		if (b.sortTimestamp !== a.sortTimestamp) {
			return b.sortTimestamp - a.sortTimestamp;
		}
	} else if (a.sortTimestamp !== null) {
		return -1;
	} else if (b.sortTimestamp !== null) {
		return 1;
	}

	return 0;
}

/**
 * Normalizes API SOP rows. When the backend returns multiple version rows
 * sharing the same `code`, selects the latest version for library display
 * while preserving every previous version row intact in `versions`.
 * Single-row-per-code responses pass through unchanged.
 */
export function groupSopVersions(rawSops = []) {
	if (!Array.isArray(rawSops) || rawSops.length === 0) {
		return [];
	}

	const normalized = rawSops
		.map((item) => getSopDisplayData(item))
		.filter(Boolean);

	const codeOrder = [];
	const groupsByCode = new Map();
	const uncoded = [];

	for (const sop of normalized) {
		if (!sop.code) {
			uncoded.push(sop);
			continue;
		}

		if (!groupsByCode.has(sop.code)) {
			groupsByCode.set(sop.code, []);
			codeOrder.push(sop.code);
		}
		groupsByCode.get(sop.code).push(sop);
	}

	const grouped = codeOrder.map((code) => {
		const rows = groupsByCode.get(code);
		if (rows.length === 1) {
			return rows[0];
		}

		const sorted = [...rows].sort(compareSopVersionsDesc);
		const latest = sorted[0];

		const preservedVersions = sorted.map((row, idx) => ({
			id: row.id ?? `${code}-v-${idx}`,
			versionNumber: row.currentVersionNumber,
			versionLabel: row.currentVersionLabel ?? `Version ${sorted.length - idx}`,
			isCurrent: idx === 0,
			title: row.title,
			fileName: row.fileName,
			fileSize: row.fileSize,
			createdAt: row.createdAt ?? row.updatedAt,
			createdAtTimestamp: row.sortTimestamp,
			status: row.status,
			statusLabel: row.statusLabel,
		}));

		return {
			...latest,
			versions:
				latest.versions.length > 0 ? latest.versions : preservedVersions,
			versionsCount:
				latest.versionsCount !== null
					? Math.max(latest.versionsCount, preservedVersions.length)
					: preservedVersions.length,
		};
	});

	return [...grouped, ...uncoded];
}

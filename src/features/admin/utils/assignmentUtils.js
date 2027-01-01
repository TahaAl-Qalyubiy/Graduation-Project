export const COMPANY_ASSIGNMENTS_DESCRIPTION =
	"Track trainee simulation progress, scenario completions, and recent assignment activity.";

export const ASSIGNMENT_STATUS_OPTIONS = [
	{ value: "not_started", label: "Not started" },
	{ value: "in_progress", label: "In progress" },
	{ value: "completed", label: "Completed" },
	{ value: "cancelled", label: "Cancelled" },
];

export const ASSIGNMENT_STATUS_FILTER_OPTIONS = [
	{ value: "all", label: "All statuses" },
	...ASSIGNMENT_STATUS_OPTIONS,
];

export function formatAssignmentStatus(status) {
	if (typeof status !== "string" || !status.trim()) return null;

	const normalized = status.trim().toLowerCase();
	switch (normalized) {
		case "not_started":
			return "not started";
		case "in_progress":
			return "in progress";
		case "completed":
			return "completed";
		case "cancelled":
			return "cancelled";
		default:
			return normalized.replace(/_/g, " ");
	}
}

export function getAssignmentStatusBadgeClasses(status) {
	const normalized =
		typeof status === "string" ? status.trim().toLowerCase() : "";

	switch (normalized) {
		case "completed":
			return "border-(--assignment-completed-border) bg-(--assignment-completed-bg) text-(--assignment-completed-text)";
		case "in_progress":
			return "border-(--assignment-in-progress-border) bg-(--assignment-in-progress-bg) text-(--assignment-in-progress-text)";
		case "not_started":
			return "border-(--assignment-not-started-border) bg-(--assignment-not-started-bg) text-(--assignment-not-started-text)";
		case "cancelled":
			return "border-(--assignment-cancelled-border) bg-(--assignment-cancelled-bg) text-(--assignment-cancelled-text)";
		default:
			return "border-(--border) bg-(--surface-2) text-(--text2)";
	}
}

export function formatAssignmentDate(value) {
	if (!value) return null;

	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return null;

	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(date);
}

function toFiniteNumber(value) {
	if (typeof value === "number" && Number.isFinite(value)) {
		return value;
	}
	if (typeof value === "string" && value.trim() !== "") {
		const parsed = Number(value);
		if (Number.isFinite(parsed)) return parsed;
	}
	return null;
}

function extractEvaluationScore(item, session) {
	const candidates = [
		item?.ai_evaluation_score,
		item?.aiEvaluationScore,
		item?.evaluation_score,
		item?.evaluationScore,
		item?.overall_score,
		item?.overallScore,
		item?.score,
		item?.evaluation?.overall_score,
		item?.evaluation?.overallScore,
		item?.evaluation?.score,
		session?.ai_evaluation_score,
		session?.aiEvaluationScore,
		session?.evaluation_score,
		session?.evaluationScore,
		session?.overall_score,
		session?.overallScore,
		session?.score,
		session?.evaluation?.overall_score,
		session?.evaluation?.overallScore,
		session?.evaluation?.score,
	];

	for (const candidate of candidates) {
		const numeric = toFiniteNumber(candidate);
		if (numeric !== null) {
			return numeric;
		}
	}

	return null;
}

export function normalizeAssignment(item) {
	if (!item || typeof item !== "object") return null;

	const id = item.id ?? item.assignment_id ?? item.assignmentId ?? null;

	const traineeObj =
		item.trainee && typeof item.trainee === "object" ? item.trainee : null;
	const scenarioObj =
		item.scenario && typeof item.scenario === "object" ? item.scenario : null;
	const sessionObj =
		item.session && typeof item.session === "object" ? item.session : null;

	const traineeName =
		(typeof traineeObj?.name === "string" && traineeObj.name.trim()) ||
		(typeof traineeObj?.full_name === "string" && traineeObj.full_name.trim()) ||
		(typeof traineeObj?.fullName === "string" && traineeObj.fullName.trim()) ||
		(typeof item.trainee_name === "string" && item.trainee_name.trim()) ||
		(typeof item.traineeName === "string" && item.traineeName.trim()) ||
		(typeof traineeObj?.email === "string" && traineeObj.email.trim()) ||
		null;

	const traineeEmail =
		(typeof traineeObj?.email === "string" && traineeObj.email.trim()) ||
		(typeof item.trainee_email === "string" && item.trainee_email.trim()) ||
		(typeof item.traineeEmail === "string" && item.traineeEmail.trim()) ||
		null;

	const scenarioTitle =
		(typeof scenarioObj?.title === "string" && scenarioObj.title.trim()) ||
		(typeof scenarioObj?.name === "string" && scenarioObj.name.trim()) ||
		(typeof item.scenario_title === "string" && item.scenario_title.trim()) ||
		(typeof item.scenarioTitle === "string" && item.scenarioTitle.trim()) ||
		null;

	const rawStatus =
		typeof item.status === "string" && item.status.trim()
			? item.status.trim().toLowerCase()
			: null;

	const assignedAtRaw =
		item.assigned_at ??
		item.assignedAt ??
		item.created_at ??
		item.createdAt ??
		null;
	const assignedTimestamp = assignedAtRaw
		? Date.parse(assignedAtRaw)
		: Number.NaN;

	const dueDateRaw = item.due_date ?? item.dueDate ?? null;

	const sessionStartedAt = formatAssignmentDate(
		sessionObj?.started_at ?? sessionObj?.startedAt,
	);
	const sessionCompletedAt = formatAssignmentDate(
		sessionObj?.completed_at ??
			sessionObj?.completedAt ??
			sessionObj?.ended_at ??
			sessionObj?.endedAt,
	);

	const evaluationScore = extractEvaluationScore(item, sessionObj);

	return {
		id,
		traineeId: traineeObj?.id ?? item.trainee_id ?? item.traineeId ?? null,
		traineeName,
		traineeEmail,
		scenarioId: scenarioObj?.id ?? item.scenario_id ?? item.scenarioId ?? null,
		scenarioTitle,
		status: rawStatus,
		statusLabel: formatAssignmentStatus(rawStatus),
		assignedAtRaw,
		assignedDate: formatAssignmentDate(assignedAtRaw),
		assignedTimestamp: Number.isNaN(assignedTimestamp)
			? null
			: assignedTimestamp,
		dueDate: formatAssignmentDate(dueDateRaw),
		session: sessionObj
			? {
					id: sessionObj.id ?? sessionObj.session_id ?? null,
					status:
						typeof sessionObj.status === "string"
							? sessionObj.status.trim().toLowerCase()
							: null,
					startedAt: sessionStartedAt,
					completedAt: sessionCompletedAt,
				}
			: null,
		evaluationScore,
		raw: item,
	};
}

export function extractDashboardPayload(response, fallbackPageSize = 10) {
	if (!response || typeof response !== "object") {
		return {
			items: [],
			total: 0,
			page: 1,
			pageSize: fallbackPageSize,
			totalPages: 0,
			counts: null,
		};
	}

	const rawData =
		response.data && typeof response.data === "object"
			? response.data
			: response;

	const list = Array.isArray(rawData)
		? rawData
		: Array.isArray(rawData.assignments)
			? rawData.assignments
			: Array.isArray(rawData.items)
				? rawData.items
				: Array.isArray(rawData.rows)
					? rawData.rows
					: [];

	const items = list.map((entry) => normalizeAssignment(entry)).filter(Boolean);

	const paginationSource =
		(rawData.pagination && typeof rawData.pagination === "object"
			? rawData.pagination
			: null) ??
		(response.pagination && typeof response.pagination === "object"
			? response.pagination
			: null) ??
		(response.meta && typeof response.meta === "object"
			? response.meta
			: null) ??
		(rawData && typeof rawData === "object" && !Array.isArray(rawData)
			? rawData
			: {});

	const total =
		toFiniteNumber(paginationSource.total) ??
		toFiniteNumber(paginationSource.total_count) ??
		toFiniteNumber(paginationSource.totalCount) ??
		toFiniteNumber(rawData.total) ??
		toFiniteNumber(rawData.counts?.total) ??
		items.length;

	const pageSize =
		toFiniteNumber(paginationSource.page_size) ??
		toFiniteNumber(paginationSource.pageSize) ??
		toFiniteNumber(paginationSource.limit) ??
		fallbackPageSize;

	const page = toFiniteNumber(paginationSource.page) ?? 1;

	const totalPages =
		toFiniteNumber(paginationSource.total_pages) ??
		toFiniteNumber(paginationSource.totalPages) ??
		(pageSize > 0 ? Math.ceil(total / pageSize) : 0);

	const counts =
		rawData.counts && typeof rawData.counts === "object"
			? rawData.counts
			: rawData.summary && typeof rawData.summary === "object"
				? rawData.summary
				: null;

	return {
		items,
		total,
		page,
		pageSize,
		totalPages,
		counts,
	};
}

export function extractAssignmentDetails(response) {
	if (!response || typeof response !== "object") return null;

	const rawData =
		response.data && typeof response.data === "object"
			? response.data
			: response;

	const candidate =
		rawData.assignment && typeof rawData.assignment === "object"
			? rawData.assignment
			: rawData;

	return normalizeAssignment(candidate);
}

import apiClient from "../../../lib/axios";

const SUPPORTED_STATUSES = new Set([
	"not_started",
	"in_progress",
	"completed",
	"cancelled",
]);

export const getCompanyAssignments = async ({
	page,
	page_size,
	status,
	scenario_id,
	trainee_id,
} = {}) => {
	const params = {};

	if (typeof page === "number" && page >= 1) {
		params.page = page;
	}

	if (typeof page_size === "number" && page_size >= 1) {
		params.page_size = page_size;
	}

	if (typeof status === "string" && SUPPORTED_STATUSES.has(status.trim())) {
		params.status = status.trim();
	}

	if (scenario_id !== undefined && scenario_id !== null && scenario_id !== "") {
		params.scenario_id = scenario_id;
	}

	if (trainee_id !== undefined && trainee_id !== null && trainee_id !== "") {
		params.trainee_id = trainee_id;
	}

	const { data: result } = await apiClient.get("/supervisor/dashboard", {
		params,
	});
	return result;
};

export const getAssignmentDetails = async (assignmentId) => {
	const { data: result } = await apiClient.get(
		`/supervisor/dashboard/assignments/${encodeURIComponent(assignmentId)}`,
	);
	return result;
};

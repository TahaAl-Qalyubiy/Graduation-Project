import apiClient from "../../../lib/axios";

export const getSops = async ({ search, status, limit, offset } = {}) => {
	const params = {};

	if (typeof search === "string" && search.trim()) {
		params.search = search.trim();
	}

	if (typeof status === "string" && status.trim() && status !== "all") {
		params.status = status.trim();
	}

	if (typeof limit === "number") {
		params.limit = limit;
	}

	if (typeof offset === "number") {
		params.offset = offset;
	}

	const { data: result } = await apiClient.get("/admin/sops", {
		params,
	});
	return result;
};

export const createSop = async (formData) => {
	const { data: result } = await apiClient.post("/admin/sops", formData);
	return result;
};

export const updateSop = async (code, formData) => {
	const { data: result } = await apiClient.put(
		`/admin/sops/${encodeURIComponent(code)}`,
		formData,
	);
	return result;
};

import apiClient from "../../../lib/axios";

export const getSops = async ({ search, status, limit, offset } = {}) => {
	const { data: result } = await apiClient.get("/admin/sops", {
		params: {
			search,
			status,
			limit,
			offset,
		},
	});
	return result;
};

export const createSop = async (formData) => {
	const { data: result } = await apiClient.post("/admin/sops", formData);
	return result;
};

export const updateSop = async (code, formData) => {
	const { data: result } = await apiClient.put(`/admin/sops/${code}`, formData);
	return result;
};

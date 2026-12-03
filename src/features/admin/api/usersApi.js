import apiClient from "../../../lib/axios";

export const getUsers = async () => {
	const { data: result } = await apiClient.get("/admin/users");
	return result;
};

export const updateUserStatus = async (id, is_active) => {
	const { data: result } = await apiClient.patch(`/admin/users/${id}/status`, {
		is_active,
	});

	return result;
};

export const updateUserRole = async (id, role, options = {}) => {
	const { data: result } = await apiClient.patch(
		`/admin/users/${id}/role`,
		{ role },
		{
			skipRefresh: options.skipRefresh ?? false,
		},
	);

	return result;
};

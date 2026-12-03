import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateUserRole } from "../api/usersApi";
import { useAuth } from "../../auth/context/AuthContext";

export const useUpdateUserRole = () => {
	const queryClient = useQueryClient();

	const { user } = useAuth();

	return useMutation({
		mutationFn: ({ id, role }) => {
			const isSelf = id === user?.id;

			return updateUserRole(id, role, {
				skipRefresh: isSelf,
			});
		},

		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["admin", "users"],
			});
		},
	});
};

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserStatus } from "../api/usersApi";

export const useUpdateUserStatus = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ id, is_active }) => updateUserStatus(id, is_active),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
	});
};

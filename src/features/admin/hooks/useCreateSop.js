import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSop } from "../api/sopsApi";

export const useCreateSop = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (formData) => createSop(formData),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: ["admin", "sops"] }),
	});
};

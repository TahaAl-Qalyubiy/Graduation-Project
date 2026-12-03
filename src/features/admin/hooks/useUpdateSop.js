import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSop } from "../api/sopsApi";

export const useUpdateSop = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ code, formData }) => updateSop(code, formData),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: ["admin", "sops"] }),
	});
};

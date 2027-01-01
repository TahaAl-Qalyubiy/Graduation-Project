import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { extractCurrentUser } from "../utils/profileUtils";

export const useCurrentUser = (options = {}) => {
	const { isAuthenticated } = useAuth();

	return useQuery({
		queryKey: ["auth", "me"],
		queryFn: async () => {
			const result = await getCurrentUser();
			return extractCurrentUser(result);
		},
		enabled: isAuthenticated,
		...options,
	});
};

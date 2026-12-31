import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getSops } from "../api/sopsApi";

export const useSops = (filters = {}) => {
	return useQuery({
		queryKey: ["admin", "sops", filters],
		queryFn: () => getSops(filters),
		placeholderData: keepPreviousData,
	});
};

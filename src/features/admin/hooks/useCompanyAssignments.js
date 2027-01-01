import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCompanyAssignments } from "../api/assignmentsApi";

export const useCompanyAssignments = (filters = {}, options = {}) => {
	return useQuery({
		queryKey: ["supervisor", "dashboard", filters],
		queryFn: () => getCompanyAssignments(filters),
		placeholderData: keepPreviousData,
		...options,
	});
};

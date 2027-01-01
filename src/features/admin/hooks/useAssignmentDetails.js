import { useQuery } from "@tanstack/react-query";
import { getAssignmentDetails } from "../api/assignmentsApi";

export const useAssignmentDetails = (assignmentId, options = {}) => {
	return useQuery({
		queryKey: ["supervisor", "dashboard", "assignment", assignmentId],
		queryFn: () => getAssignmentDetails(assignmentId),
		enabled: Boolean(assignmentId),
		...options,
	});
};

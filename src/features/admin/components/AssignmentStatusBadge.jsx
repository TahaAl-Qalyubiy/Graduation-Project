import {
	formatAssignmentStatus,
	getAssignmentStatusBadgeClasses,
} from "../utils/assignmentUtils";

export default function AssignmentStatusBadge({ status }) {
	const label = formatAssignmentStatus(status);
	if (!label) {
		return <span className="text-xs text-(--text2)">—</span>;
	}

	return (
		<span
			className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium leading-none ${getAssignmentStatusBadgeClasses(status)}`}
		>
			{label}
		</span>
	);
}

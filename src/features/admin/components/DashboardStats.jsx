import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import SupervisorAccountOutlinedIcon from "@mui/icons-material/SupervisorAccountOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

import StatCard from "./StatCard";

export default function DashboardStats({
	usersStats,
	assignmentsStats,
	sopsStats,
}) {
	const cards = [
		{
			key: "total-users",
			label: "Total Users",
			value: usersStats.totalUsers,
			helperText: "Registered users & pending invites",
			icon: GroupOutlinedIcon,
			accentClass: "bg-(--surface-2) text-(--text)",
			isLoading: usersStats.isLoading,
			isError: usersStats.isError,
			errorMessage: usersStats.errorMessage,
			onRetry: usersStats.onRetry,
		},
		{
			key: "total-trainees",
			label: "Total Trainees",
			value: usersStats.totalTrainees,
			helperText: "Users with trainee role",
			icon: SchoolOutlinedIcon,
			accentClass:
				"bg-(--assignment-in-progress-bg) text-(--assignment-in-progress-text)",
			isLoading: usersStats.isLoading,
			isError: usersStats.isError,
			errorMessage: usersStats.errorMessage,
			onRetry: usersStats.onRetry,
		},
		{
			key: "total-supervisors",
			label: "Total Supervisors",
			value: usersStats.totalSupervisors,
			helperText: "Users with supervisor role",
			icon: SupervisorAccountOutlinedIcon,
			accentClass:
				"bg-(--status-draft-bg) text-(--status-draft-text)",
			isLoading: usersStats.isLoading,
			isError: usersStats.isError,
			errorMessage: usersStats.errorMessage,
			onRetry: usersStats.onRetry,
		},
		{
			key: "active-accounts",
			label: "Active Accounts",
			value: usersStats.activeAccounts,
			helperText: "Verified active registered users",
			icon: VerifiedUserOutlinedIcon,
			accentClass:
				"bg-(--assignment-completed-bg) text-(--assignment-completed-text)",
			isLoading: usersStats.isLoading,
			isError: usersStats.isError,
			errorMessage: usersStats.errorMessage,
			onRetry: usersStats.onRetry,
		},
		{
			key: "total-assignments",
			label: "Total Assignments",
			value: assignmentsStats.total,
			helperText: "Training assignments across company",
			icon: AssignmentOutlinedIcon,
			accentClass: "bg-(--surface-2) text-(--text)",
			isLoading: assignmentsStats.isLoading,
			isError: assignmentsStats.isError,
			errorMessage: assignmentsStats.errorMessage,
			onRetry: assignmentsStats.onRetry,
		},
		{
			key: "sop-documents",
			label: "SOP Documents",
			value: sopsStats.total,
			helperText: "Knowledge base procedure documents",
			icon: DescriptionOutlinedIcon,
			accentClass: "bg-(--surface-2) text-(--text)",
			isLoading: sopsStats.isLoading,
			isError: sopsStats.isError,
			errorMessage: sopsStats.errorMessage,
			onRetry: sopsStats.onRetry,
		},
	];

	return (
		<section aria-label="Statistics overview">
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{cards.map(({ key, ...cardProps }) => (
					<StatCard key={key} {...cardProps} />
				))}
			</div>
		</section>
	);
}

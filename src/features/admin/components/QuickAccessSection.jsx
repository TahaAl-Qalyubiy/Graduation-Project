import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";

import QuickAccessCard from "./QuickAccessCard";

const QUICK_ACCESS_ITEMS = [
	{
		title: "Users Management",
		description: "Manage trainees, supervisors, accounts, and roles.",
		to: "/admin/users",
		icon: GroupOutlinedIcon,
	},
	{
		title: "Company Assignments",
		description: "Monitor training assignments and trainee progress.",
		to: "/admin/assignments",
		icon: AssignmentOutlinedIcon,
	},
	{
		title: "SOP Document Library",
		description: "Upload, manage, and organize training procedures.",
		to: "/admin/sop-documents",
		icon: DescriptionOutlinedIcon,
	},
];

export default function QuickAccessSection() {
	return (
		<section aria-labelledby="quick-access-heading" className="mt-6">
			<div className="mb-3.5">
				<h2
					id="quick-access-heading"
					className="text-base font-bold text-(--text) sm:text-lg"
				>
					Quick Access
				</h2>
				<p className="mt-0.5 text-xs text-(--text2) sm:text-sm">
					Navigate directly to core administrative workspaces.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{QUICK_ACCESS_ITEMS.map((item) => (
					<QuickAccessCard
						key={item.to}
						title={item.title}
						description={item.description}
						to={item.to}
						icon={item.icon}
					/>
				))}
			</div>
		</section>
	);
}

import { NavLink } from "react-router-dom";

import BrandLogo from "../common/BrandLogo";
import UserMenu from "../common/UserMenu";
import {
	HomeIcon,
	DocumentIcon,
	PieChartIcon,
	UsersIcon,
	CloseIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
} from "../../features/admin/components/icons";

const adminNavItems = [
	{ label: "Home", to: "/admin", icon: HomeIcon, end: true },
	{
		label: "SOP Documents library",
		to: "/admin/sop-documents",
		icon: DocumentIcon,
	},
	{
		label: "Company assignments dashboard",
		to: "/admin/assignments",
		icon: PieChartIcon,
	},
	{ label: "Users", to: "/admin/users", icon: UsersIcon },
];

export default function AdminSidebar({
	open = false,
	collapsed = false,
	onClose,
	onToggleCollapse,
}) {
	return (
		<>
			{/* Mobile Backdrop */}
			<button
				type="button"
				aria-label="Close sidebar"
				onClick={onClose}
				className={`fixed inset-0 z-30 bg-black/40 transition-opacity lg:hidden ${
					open ? "opacity-100" : "pointer-events-none opacity-0"
				}`}
			/>

			{/* Sidebar */}
			<aside
				className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-(--border) bg-(--surface) text-(--text) transition-all duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
					open ? "translate-x-0" : "-translate-x-full"
				} ${collapsed ? "w-64 lg:w-20" : "w-64"}`}
			>
				{/* Brand Header */}
				<div
					className={`flex items-center border-b border-(--border)/60 px-4 py-5 ${
						collapsed ? "justify-between lg:flex-col lg:gap-3 lg:px-3" : "justify-between gap-2"
					}`}
				>
					<BrandLogo
						to="/admin"
						size="md"
						collapsed={collapsed}
						roleBadge="ADMIN"
						subtitle="Training Workspace"
						onClick={onClose}
					/>

					{/* Mobile close button */}
					<button
						type="button"
						onClick={onClose}
						aria-label="Close sidebar"
						className="rounded-lg p-1.5 text-(--text2) transition-colors hover:bg-(--surface-2) hover:text-(--text) lg:hidden"
					>
						<CloseIcon size={18} />
					</button>

					{/* Desktop collapse toggle */}
					{onToggleCollapse && (
						<button
							type="button"
							onClick={onToggleCollapse}
							aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
							title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
							className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-(--border) bg-(--bg) text-(--text2) transition-colors hover:bg-(--surface-2) hover:text-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) lg:inline-flex"
						>
							{collapsed ? (
								<ChevronRightIcon size={15} />
							) : (
								<ChevronLeftIcon size={15} />
							)}
						</button>
					)}
				</div>

				{/* Navigation */}
				<nav
					aria-label="Admin navigation"
					className="mt-4 flex-1 space-y-1 overflow-y-auto px-3"
				>
					{adminNavItems.map(({ label, to, icon: Icon, end }) => (
						<NavLink
							key={to}
							to={to}
							end={end}
							onClick={onClose}
							title={collapsed ? label : undefined}
							className={({ isActive }) =>
								`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${
									collapsed ? "lg:justify-center lg:px-2" : "gap-3"
								} ${
									isActive
										? "bg-(--surface-2) font-semibold text-(--text)"
										: "text-(--text2) hover:bg-(--surface-2)/70 hover:text-(--text)"
								}`
							}
						>
							<Icon size={20} className="shrink-0" />

							<span
								className={`leading-snug ${collapsed ? "lg:sr-only" : ""}`}
							>
								{label}
							</span>
						</NavLink>
					))}
				</nav>

				{/* User Account Menu */}
				<div className="border-t border-(--border) p-3">
					<UserMenu
						collapsed={collapsed}
						placement="top"
						onNavigate={onClose}
					/>
				</div>
			</aside>
		</>
	);
}

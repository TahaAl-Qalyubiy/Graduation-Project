import { NavLink } from "react-router-dom";

import {
	SearchIcon,
	HomeIcon,
	DocumentIcon,
	PieChartIcon,
	UsersIcon,
	MoreIcon,
	CloseIcon,
} from "../../features/admin/components/icons";

import AvatarPlaceholder from "../../features/admin/components/AvatarPlaceholder";
import { currentAdmin } from "../../features/admin/data/placeholderData";

export const adminNavItems = [
	{
		label: "Home",
		to: "/admin",
		icon: HomeIcon,
		end: true,
	},
	{
		label: "SOP Documents Library",
		to: "/admin/sop-documents",
		icon: DocumentIcon,
	},
	{
		label: "Company Assignments Dashboard",
		to: "/admin/assignments",
		icon: PieChartIcon,
	},
	{
		label: "Users",
		to: "/admin/users",
		icon: UsersIcon,
	},
];

/**
 * Admin Sidebar
 *
 * Desktop:
 * - Fixed sidebar on the left.
 *
 * Mobile:
 * - Slide-in drawer controlled by open / onClose.
 */
export default function AdminSidebar({ open = false, onClose }) {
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
				className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-(--border) bg-(--surface) text-(--text) transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
					open ? "translate-x-0" : "-translate-x-full"
				}`}
			>
				{/* Logo */}
				<div className="flex items-center justify-between px-5 pt-6 pb-5">
					<span className="text-2xl font-semibold italic tracking-tight text-(--text)">
						Logo
					</span>

					<button
						type="button"
						onClick={onClose}
						aria-label="Close sidebar"
						className="rounded p-1 text-(--text2) transition-colors hover:bg-(--surface-2) lg:hidden"
					>
						<CloseIcon size={18} />
					</button>
				</div>

				{/* Search */}
				<div className="px-5">
					<label className="flex items-center gap-2 border border-(--border) bg-(--bg) px-3 py-2">
						<SearchIcon size={16} className="shrink-0 text-(--text2)" />

						<input
							type="text"
							placeholder="Search"
							aria-label="Search navigation"
							className="w-full min-w-0 bg-transparent text-sm text-(--text) outline-none placeholder:text-(--text2)"
						/>
					</label>
				</div>

				{/* Navigation */}
				<nav
					aria-label="Admin navigation"
					className="mt-5 flex-1 space-y-1 overflow-y-auto px-3"
				>
					{adminNavItems.map(({ label, to, icon: Icon, end }) => (
						<NavLink
							key={to}
							to={to}
							end={end}
							onClick={onClose}
							className={({ isActive }) =>
								`flex items-start gap-3 rounded px-3 py-2 text-sm font-medium transition-colors ${
									isActive
										? "bg-(--surface-2) text-(--text)"
										: "text-(--text) hover:bg-(--surface-2)"
								}`
							}
						>
							<Icon size={20} className="mt-px shrink-0" />

							<span className="leading-snug">{label}</span>
						</NavLink>
					))}
				</nav>

				{/* User Profile */}
				<div className="mx-5 flex items-center gap-3 border-t border-(--border) py-5">
					<AvatarPlaceholder size="md" />

					<div className="min-w-0 flex-1">
						<p className="truncate text-xs font-semibold text-(--text)">
							{currentAdmin.name}
						</p>

						<p className="truncate text-xs text-(--text2)">
							{currentAdmin.email}
						</p>
					</div>

					<button
						type="button"
						aria-label="Account menu"
						className="rounded p-1 text-(--text) transition-colors hover:bg-(--surface-2)"
					>
						<MoreIcon size={18} />
					</button>
				</div>
			</aside>
		</>
	);
}

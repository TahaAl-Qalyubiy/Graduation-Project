import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

import BrandLogo from "../common/BrandLogo";
import ThemeToggle from "../common/ThemeToggle";
import UserMenu from "../common/UserMenu";
import {
	HomeIcon,
	DocumentIcon,
	PieChartIcon,
	MenuIcon,
	CloseIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
} from "../../features/admin/components/icons";

import { useAuth } from "../../features/auth/context/AuthContext";

const ROLE_NAV_CONFIG = {
	supervisor: {
		homeRoute: "/dashboard",
		roleBadge: "SUPERVISOR",
		items: [
			{ label: "Dashboard", to: "/dashboard", icon: HomeIcon, end: true },
			{ label: "Scenarios", to: "/scenarios", icon: DocumentIcon },
			{ label: "Assignments", to: "/assignments", icon: PieChartIcon },
		],
	},
	trainee: {
		homeRoute: "/assignments",
		roleBadge: "TRAINEE",
		items: [
			{ label: "Assignments", to: "/assignments", icon: PieChartIcon, end: true },
			{ label: "History", to: "/history", icon: HomeIcon },
			{ label: "Knowledge", to: "/knowledge", icon: DocumentIcon },
		],
	},
	admin: {
		homeRoute: "/admin",
		roleBadge: "ADMIN",
		items: [{ label: "Admin Home", to: "/admin", icon: HomeIcon, end: true }],
	},
};

const BREADCRUMB_MAP = {
	profile: "Profile",
	dashboard: "Dashboard",
	scenarios: "Scenarios",
	assignments: "Assignments",
	history: "History",
	knowledge: "Knowledge",
};

export default function AppLayout({ children }) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const location = useLocation();
	const { user } = useAuth();

	const roleKey = user?.role?.toLowerCase();
	const navConfig = ROLE_NAV_CONFIG[roleKey] ?? {
		homeRoute: "/profile",
		roleBadge: roleKey ? roleKey.toUpperCase() : "",
		items: [],
	};

	const currentPage =
		location.pathname.split("/").filter(Boolean).pop() || "Workspace";

	const breadcrumbLabel =
		BREADCRUMB_MAP[currentPage] ??
		currentPage
			.replace(/-/g, " ")
			.replace(/\b\w/g, (char) => char.toUpperCase());

	return (
		<div className="flex min-h-screen bg-(--bg) text-(--text)">
			{/* Mobile Backdrop */}
			<button
				type="button"
				aria-label="Close sidebar"
				onClick={() => setSidebarOpen(false)}
				className={`fixed inset-0 z-30 bg-black/40 transition-opacity lg:hidden ${
					sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
				}`}
			/>

			{/* Sidebar */}
			<aside
				className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-(--border) bg-(--surface) text-(--text) transition-all duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
					sidebarOpen ? "translate-x-0" : "-translate-x-full"
				} ${sidebarCollapsed ? "w-64 lg:w-20" : "w-64"}`}
			>
				{/* Brand Header */}
				<div
					className={`flex items-center border-b border-(--border)/60 px-4 py-5 ${
						sidebarCollapsed
							? "justify-between lg:flex-col lg:gap-3 lg:px-3"
							: "justify-between gap-2"
					}`}
				>
					<BrandLogo
						to={navConfig.homeRoute}
						size="md"
						collapsed={sidebarCollapsed}
						roleBadge={navConfig.roleBadge}
						subtitle="Training Workspace"
						onClick={() => setSidebarOpen(false)}
					/>

					<button
						type="button"
						onClick={() => setSidebarOpen(false)}
						aria-label="Close sidebar"
						className="rounded-lg p-1.5 text-(--text2) transition-colors hover:bg-(--surface-2) hover:text-(--text) lg:hidden"
					>
						<CloseIcon size={18} />
					</button>

					<button
						type="button"
						onClick={() => setSidebarCollapsed((prev) => !prev)}
						aria-label={
							sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
						}
						title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
						className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-(--border) bg-(--bg) text-(--text2) transition-colors hover:bg-(--surface-2) hover:text-(--text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) lg:inline-flex"
					>
						{sidebarCollapsed ? (
							<ChevronRightIcon size={15} />
						) : (
							<ChevronLeftIcon size={15} />
						)}
					</button>
				</div>

				{/* Navigation */}
				<nav
					aria-label="Workspace navigation"
					className="mt-4 flex-1 space-y-1 overflow-y-auto px-3"
				>
					{navConfig.items.map(({ label, to, icon: Icon, end }) => (
						<NavLink
							key={to}
							to={to}
							end={end}
							onClick={() => setSidebarOpen(false)}
							title={sidebarCollapsed ? label : undefined}
							className={({ isActive }) =>
								`flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${
									sidebarCollapsed ? "lg:justify-center lg:px-2" : "gap-3"
								} ${
									isActive
										? "bg-(--surface-2) font-semibold text-(--text)"
										: "text-(--text2) hover:bg-(--surface-2)/70 hover:text-(--text)"
								}`
							}
						>
							<Icon size={20} className="shrink-0" />

							<span
								className={`leading-snug ${sidebarCollapsed ? "lg:sr-only" : ""}`}
							>
								{label}
							</span>
						</NavLink>
					))}
				</nav>

				{/* User Account Menu */}
				<div className="border-t border-(--border) p-3">
					<UserMenu
						collapsed={sidebarCollapsed}
						placement="top"
						onNavigate={() => setSidebarOpen(false)}
					/>
				</div>
			</aside>

			<div className="flex min-w-0 flex-1 flex-col">
				{/* Mobile top header */}
				<header className="flex items-center justify-between border-b border-(--border) bg-(--surface) px-4 py-3 lg:hidden">
					<div className="flex min-w-0 items-center gap-2.5">
						<button
							type="button"
							onClick={() => setSidebarOpen(true)}
							aria-label="Open sidebar"
							className="rounded-lg p-2 text-(--text) transition-colors hover:bg-(--surface-2)"
						>
							<MenuIcon size={22} />
						</button>

						<BrandLogo
							to={navConfig.homeRoute}
							size="sm"
							roleBadge={navConfig.roleBadge}
						/>
					</div>

					<ThemeToggle variant="icon" className="h-9 w-9" />
				</header>

				<main className="min-w-0 flex-1 bg-(--bg) px-4 pb-8 pt-5 sm:px-6 lg:px-8 lg:pt-5">
					<div className="mx-auto w-full max-w-7xl">
						{/* Top bar */}
						<div className="mb-7 flex items-center justify-between gap-4">
							<nav
								aria-label="Breadcrumb"
								className="flex min-w-0 items-center gap-2 text-xs text-(--text2)"
							>
								<span>Persona</span>
								<span aria-hidden="true">›</span>
								<span className="truncate font-medium text-(--text)">
									{breadcrumbLabel}
								</span>
							</nav>

							<ThemeToggle variant="pill" className="hidden lg:inline-flex" />
						</div>

						{children ?? <Outlet />}
					</div>
				</main>
			</div>
		</div>
	);
}

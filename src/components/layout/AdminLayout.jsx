import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import BrandLogo from "../common/BrandLogo";
import ThemeToggle from "../common/ThemeToggle";
import { MenuIcon } from "../../features/admin/components/icons";

const BREADCRUMB_MAP = {
	admin: "Home",
	profile: "Profile",
	"sop-documents": "SOP Documents library",
	assignments: "Company assignments dashboard",
};

export default function AdminLayout({ children }) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const location = useLocation();

	const currentPage =
		location.pathname.split("/").filter(Boolean).pop() || "Home";

	const breadcrumbLabel =
		BREADCRUMB_MAP[currentPage] ??
		currentPage
			.replace(/-/g, " ")
			.replace(/\b\w/g, (char) => char.toUpperCase());

	return (
		<div className="flex min-h-screen bg-(--bg) text-(--text)">
			<AdminSidebar
				open={sidebarOpen}
				collapsed={sidebarCollapsed}
				onClose={() => setSidebarOpen(false)}
				onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
			/>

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

						<BrandLogo to="/admin" size="sm" roleBadge="ADMIN" />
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

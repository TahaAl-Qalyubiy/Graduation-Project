import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import { MenuIcon } from "../../features/admin/components/icons";

import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

export default function AdminLayout({ children }) {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const location = useLocation();

	const [isDark, setIsDark] = useState(
		() => localStorage.getItem("persona-theme") === "dark",
	);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDark);
		localStorage.setItem("persona-theme", isDark ? "dark" : "light");
	}, [isDark]);

	const currentPage =
		location.pathname.split("/").filter(Boolean).pop() || "Home";

	const breadcrumbMap = {
		admin: "Home",
		"sop-documents": "SOP Documents library",
		assignments: "Company assignments dashboard",
	};

	const breadcrumbLabel =
		breadcrumbMap[currentPage] ??
		currentPage
			.replace(/-/g, " ")
			.replace(/\b\w/g, (char) => char.toUpperCase());

	return (
		<div className="flex min-h-screen bg-(--bg) text-(--text)">
			<AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

			<div className="flex min-w-0 flex-1 flex-col">
				{/* Mobile sidebar trigger */}
				<header className="flex items-center border-b border-(--border) bg-(--surface) px-4 py-3 lg:hidden">
					<button
						type="button"
						onClick={() => setSidebarOpen(true)}
						aria-label="Open sidebar"
						className="rounded-lg p-2 text-(--text) transition-colors hover:bg-(--surface-2)"
					>
						<MenuIcon size={22} />
					</button>
					<span className="ml-2 text-lg font-semibold text-(--text)">
						Persona
					</span>
				</header>

				<main className="min-w-0 flex-1 bg-(--bg) px-4 pb-8 pt-5 sm:px-6 lg:px-8 lg:pt-5">
					<div className="mx-auto w-full max-w-7xl">
						{/* Top bar */}
						<div className="mb-7 flex items-center justify-between">
							<nav
								aria-label="Breadcrumb"
								className="flex items-center gap-2 text-xs text-(--text2)"
							>
								<span>Persona</span>
								<span aria-hidden="true">›</span>
								<span className="font-medium text-(--text)">
									{breadcrumbLabel}
								</span>
							</nav>

							<button
								type="button"
								onClick={() => setIsDark((prev) => !prev)}
								aria-label={
									isDark ? "Switch to light mode" : "Switch to dark mode"
								}
								title={isDark ? "Light Mode" : "Dark Mode"}
								className="inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-3 py-2 text-xs font-medium text-(--text) transition-colors hover:bg-(--surface-2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
							>
								{isDark ? (
									<LightModeOutlinedIcon sx={{ fontSize: 16 }} />
								) : (
									<DarkModeOutlinedIcon sx={{ fontSize: 16 }} />
								)}
								<span>{isDark ? "Light Mode" : "Dark Mode"}</span>
							</button>
						</div>

						{children ?? <Outlet />}
					</div>
				</main>
			</div>
		</div>
	);
}

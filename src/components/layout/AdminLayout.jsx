import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import { MenuIcon } from "../../features/admin/components/icons";

export default function AdminLayout({ children }) {
	const [sidebarOpen, setSidebarOpen] = useState(false);

	return (
		<div className="flex min-h-screen bg-(--bg) text-(--text)">
			<AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

			<div className="flex min-w-0 flex-1 flex-col">
				{/* Mobile Header */}
				<header className="sticky top-0 z-20 flex items-center gap-3 border-b border-(--border) bg-(--surface) px-4 py-3 lg:hidden">
					<button
						type="button"
						onClick={() => setSidebarOpen(true)}
						aria-label="Open sidebar"
						className="rounded p-1 text-(--text) hover:bg-(--surface-2)"
					>
						<MenuIcon size={22} />
					</button>

					<span className="text-xl font-semibold italic">Logo</span>
				</header>

				{/* Page Content */}
				<main className="flex-1 bg-(--surface) px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
					<div className="mx-auto w-full max-w-7xl">
						{children ?? <Outlet />}
					</div>
				</main>
			</div>
		</div>
	);
}

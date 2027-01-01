import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

import UserAvatar from "./UserAvatar";
import ThemeToggle from "./ThemeToggle";
import { MoreIcon } from "../../features/admin/components/icons";

import { useAuth } from "../../features/auth/context/AuthContext";
import { useSignout } from "../../features/auth/hooks/useSignout";
import {
	formatRoleLabel,
	getRoleBadgeClasses,
} from "../../features/auth/utils/profileUtils";

export default function UserMenu({
	collapsed = false,
	placement = "top",
	onNavigate,
}) {
	const [isOpen, setIsOpen] = useState(false);
	const menuRef = useRef(null);
	const location = useLocation();

	const { user } = useAuth();
	const signoutMutation = useSignout();
	const isSigningOut = signoutMutation.isPending;

	const isProfileActive = location.pathname === "/profile";

	useEffect(() => {
		if (!isOpen) return;

		const handlePointerDown = (event) => {
			if (menuRef.current && !menuRef.current.contains(event.target)) {
				setIsOpen(false);
			}
		};

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handlePointerDown);
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("mousedown", handlePointerDown);
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isOpen]);

	const handleLogout = () => {
		if (isSigningOut) return;
		signoutMutation.mutate();
	};

	const displayName = user?.name || "Account";
	const displayEmail = user?.email || "";
	const roleLabel = formatRoleLabel(user?.role);

	const popoverPosition =
		placement === "top"
			? collapsed
				? "bottom-0 left-full ml-2"
				: "bottom-full left-0 right-0 mb-2"
			: "top-full right-0 mt-2 w-60";

	return (
		<div ref={menuRef} className="relative">
			<button
				type="button"
				aria-haspopup="menu"
				aria-expanded={isOpen}
				aria-label="Open account menu"
				title={collapsed ? `${displayName} (${roleLabel})` : undefined}
				onClick={() => setIsOpen((prev) => !prev)}
				className={`flex w-full items-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${
					isOpen || isProfileActive
						? "border-(--primary)/60 bg-(--surface-2)/70"
						: "border-(--border) bg-(--bg)/50 hover:bg-(--surface-2)"
				} ${collapsed ? "justify-center p-2" : "gap-3 px-3 py-2.5 text-left"}`}
			>
				<UserAvatar name={user?.name} email={user?.email} size="md" />

				{!collapsed && (
					<>
						<div className="min-w-0 flex-1">
							<p className="truncate text-xs font-semibold text-(--text)">
								{displayName}
							</p>

							{displayEmail && (
								<p className="truncate text-[11px] text-(--text2)">
									{displayEmail}
								</p>
							)}
						</div>

						<MoreIcon size={17} className="shrink-0 text-(--text2)" />
					</>
				)}
			</button>

			{isOpen && (
				<div
					role="menu"
					aria-label="Account options"
					className={`absolute z-50 min-w-56 rounded-xl border border-(--border) bg-(--elevated) p-2 shadow-xl ${popoverPosition}`}
				>
					{/* User Identity Summary */}
					<div className="border-b border-(--border) px-3 pt-1.5 pb-2.5">
						<div className="flex items-center justify-between gap-2">
							<p className="truncate text-xs font-semibold text-(--text)">
								{displayName}
							</p>

							{user?.role && (
								<span
									className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium leading-none ${getRoleBadgeClasses(user.role)}`}
								>
									{roleLabel}
								</span>
							)}
						</div>

						{displayEmail && (
							<p className="mt-0.5 truncate text-[11px] text-(--text2)">
								{displayEmail}
							</p>
						)}
					</div>

					{/* Menu Actions */}
					<div className="mt-1.5 space-y-0.5">
						<Link
							to="/profile"
							role="menuitem"
							onClick={() => {
								setIsOpen(false);
								onNavigate?.();
							}}
							className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${
								isProfileActive
									? "bg-(--surface-2) font-semibold text-(--text)"
									: "text-(--text) hover:bg-(--surface-2)"
							}`}
						>
							<PersonOutlineOutlinedIcon
								sx={{ fontSize: 18 }}
								className="text-(--text2)"
							/>
							<span>Profile</span>
						</Link>

						<ThemeToggle variant="menuItem" />
					</div>

					<div className="my-1.5 border-t border-(--border)" />

					<button
						type="button"
						role="menuitem"
						disabled={isSigningOut}
						onClick={handleLogout}
						className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-500 transition-colors hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
					>
						{isSigningOut ? (
							<CircularProgress size={16} thickness={5} color="inherit" />
						) : (
							<LogoutOutlinedIcon sx={{ fontSize: 18 }} />
						)}
						<span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
					</button>
				</div>
			)}
		</div>
	);
}

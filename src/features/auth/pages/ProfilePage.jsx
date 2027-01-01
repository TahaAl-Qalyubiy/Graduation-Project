import CircularProgress from "@mui/material/CircularProgress";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

import AdminLayout from "../../../components/layout/AdminLayout";
import AppLayout from "../../../components/layout/AppLayout";
import UserAvatar from "../../../components/common/UserAvatar";
import ThemeToggle from "../../../components/common/ThemeToggle";
import PageHeader from "../../admin/components/PageHeader";
import Button from "../../admin/components/Button";

import { useAuth } from "../context/AuthContext";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useSignout } from "../hooks/useSignout";
import { getApiErrorMessage } from "../../../utils/apiError";
import {
	formatRoleLabel,
	getRoleBadgeClasses,
} from "../utils/profileUtils";

function ProfileSkeleton() {
	return (
		<div
			className="space-y-6"
			aria-busy="true"
			aria-label="Loading profile information"
		>
			<div className="flex flex-col gap-4 rounded-2xl border border-(--border) bg-(--surface) p-6 sm:flex-row sm:items-center">
				<div className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-(--surface-2)" />
				<div className="space-y-2.5">
					<div className="h-6 w-48 animate-pulse rounded bg-(--surface-2)" />
					<div className="h-4 w-56 animate-pulse rounded bg-(--surface-2)" />
				</div>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
				{[0, 1].map((card) => (
					<div
						key={card}
						className="space-y-4 rounded-2xl border border-(--border) bg-(--surface) p-6"
					>
						<div className="h-5 w-40 animate-pulse rounded bg-(--surface-2)" />
						<div className="space-y-3">
							<div className="h-12 w-full animate-pulse rounded-xl bg-(--surface-2)" />
							<div className="h-12 w-full animate-pulse rounded-xl bg-(--surface-2)" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

function InfoField({ label, value, mono = false }) {
	return (
		<div className="flex flex-col gap-1 rounded-xl border border-(--border) bg-(--bg) px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
			<dt className="text-xs font-medium text-(--text2)">{label}</dt>
			<dd
				className={`truncate text-sm font-semibold text-(--text) ${
					mono ? "font-mono text-xs" : ""
				}`}
				title={typeof value === "string" ? value : undefined}
			>
				{value || "—"}
			</dd>
		</div>
	);
}

export default function ProfilePage() {
	const { user: authUser } = useAuth();
	const currentUserQuery = useCurrentUser();
	const signoutMutation = useSignout();

	const profile = currentUserQuery.data;
	const activeRole = profile?.role ?? authUser?.role;
	const isSigningOut = signoutMutation.isPending;

	const handleLogout = () => {
		if (isSigningOut) return;
		signoutMutation.mutate();
	};

	const Layout = activeRole === "admin" ? AdminLayout : AppLayout;

	return (
		<Layout>
			<PageHeader
				eyebrow="ACCOUNT"
				title="Profile"
				description="View your personal details, workspace role, and organization information."
			/>

			{currentUserQuery.isLoading ? (
				<ProfileSkeleton />
			) : currentUserQuery.isError ? (
				<div
					role="alert"
					className="flex flex-col items-center justify-center rounded-2xl border border-red-500/25 bg-(--surface) px-6 py-12 text-center"
				>
					<p className="text-base font-semibold text-(--text)">
						Unable to load profile information
					</p>
					<p className="mt-1.5 max-w-md text-sm text-(--text2)">
						{getApiErrorMessage(currentUserQuery.error)}
					</p>
					<Button
						variant="outline"
						className="mt-5"
						onClick={() => currentUserQuery.refetch()}
					>
						Try again
					</Button>
				</div>
			) : !profile ? (
				<div className="flex flex-col items-center justify-center rounded-2xl border border-(--border) bg-(--surface) px-6 py-12 text-center">
					<p className="text-base font-semibold text-(--text)">
						No profile data available
					</p>
					<p className="mt-1 text-sm text-(--text2)">
						Your account information could not be retrieved.
					</p>
					<Button
						variant="outline"
						className="mt-5"
						onClick={() => currentUserQuery.refetch()}
					>
						Refresh
					</Button>
				</div>
			) : (
				<div className="space-y-6">
					{/* Profile Header Card */}
					<section
						aria-label="Profile overview"
						className="flex flex-col gap-5 rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between"
					>
						<div className="flex min-w-0 items-center gap-4">
							<UserAvatar
								name={profile.name}
								email={profile.email}
								size="xl"
							/>

							<div className="min-w-0">
								<div className="flex flex-wrap items-center gap-2.5">
									<h2 className="truncate text-xl font-bold tracking-tight text-(--text)">
										{profile.name || "Unnamed User"}
									</h2>

									{profile.role && (
										<span
											className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium leading-none ${getRoleBadgeClasses(profile.role)}`}
										>
											{formatRoleLabel(profile.role)}
										</span>
									)}
								</div>

								{profile.email && (
									<p className="mt-1 truncate text-sm text-(--text2)">
										{profile.email}
									</p>
								)}
							</div>
						</div>

						{profile.company?.name && (
							<div className="inline-flex w-fit items-center gap-2 rounded-xl border border-(--border) bg-(--bg) px-3.5 py-2 text-xs font-medium text-(--text)">
								<BusinessOutlinedIcon
									sx={{ fontSize: 16 }}
									className="text-(--text2)"
									aria-hidden="true"
								/>
								<span>{profile.company.name}</span>
							</div>
						)}
					</section>

					{/* Personal & Organization Information */}
					<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
						{/* Personal Information */}
						<section
							aria-labelledby="personal-info-heading"
							className="rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-xs"
						>
							<div className="mb-4 flex items-center gap-2.5">
								<span
									className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-(--surface-2) text-(--text)"
									aria-hidden="true"
								>
									<PersonOutlineOutlinedIcon sx={{ fontSize: 18 }} />
								</span>
								<div>
									<h3
										id="personal-info-heading"
										className="text-base font-bold text-(--text)"
									>
										Personal Information
									</h3>
									<p className="text-xs text-(--text2)">
										Read-only account identity details.
									</p>
								</div>
							</div>

							<dl className="space-y-2.5">
								<InfoField label="Full Name" value={profile.name} />
								<InfoField label="Email Address" value={profile.email} />
								<InfoField
									label="Role"
									value={formatRoleLabel(profile.role)}
								/>
							</dl>
						</section>

						{/* Organization Information */}
						<section
							aria-labelledby="organization-info-heading"
							className="rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-xs"
						>
							<div className="mb-4 flex items-center gap-2.5">
								<span
									className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-(--surface-2) text-(--text)"
									aria-hidden="true"
								>
									<BusinessOutlinedIcon sx={{ fontSize: 18 }} />
								</span>
								<div>
									<h3
										id="organization-info-heading"
										className="text-base font-bold text-(--text)"
									>
										Organization Information
									</h3>
									<p className="text-xs text-(--text2)">
										Workspace and company membership.
									</p>
								</div>
							</div>

							<dl className="space-y-2.5">
								<InfoField
									label="Company Name"
									value={profile.company?.name}
								/>

								{profile.role === "admin" && profile.company?.id && (
									<InfoField
										label="Company ID"
										value={String(profile.company.id)}
										mono
									/>
								)}
							</dl>

							<p className="mt-4 text-xs text-(--text2)">
								Profile and organization details are read-only and managed by
								your workspace administrator.
							</p>
						</section>
					</div>

					{/* Preferences & Session */}
					<section
						aria-labelledby="preferences-session-heading"
						className="rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-xs"
					>
						<div className="mb-4 flex items-center gap-2.5">
							<span
								className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-(--surface-2) text-(--text)"
								aria-hidden="true"
							>
								<TuneOutlinedIcon sx={{ fontSize: 18 }} />
							</span>
							<div>
								<h3
									id="preferences-session-heading"
									className="text-base font-bold text-(--text)"
								>
									Preferences &amp; Session
								</h3>
								<p className="text-xs text-(--text2)">
									Appearance settings and account session controls.
								</p>
							</div>
						</div>

						{signoutMutation.isError && (
							<div
								role="alert"
								className="mb-4 rounded-lg border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-500"
							>
								{getApiErrorMessage(signoutMutation.error)}
							</div>
						)}

						<div className="divide-y divide-(--border) rounded-xl border border-(--border) bg-(--bg)">
							<div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
								<div>
									<p className="text-sm font-medium text-(--text)">
										Appearance
									</p>
									<p className="text-xs text-(--text2)">
										Switch between Light Mode and Dark Mode across Persona.
									</p>
								</div>

								<ThemeToggle variant="pill" />
							</div>

							<div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
								<div>
									<p className="text-sm font-medium text-(--text)">Sign out</p>
									<p className="text-xs text-(--text2)">
										End your current session and clear local cached data.
									</p>
								</div>

								<Button
									type="button"
									variant="outline"
									disabled={isSigningOut}
									onClick={handleLogout}
									className="border-red-500/30 text-red-500 hover:bg-red-500/10"
								>
									{isSigningOut ? (
										<>
											<CircularProgress
												size={15}
												thickness={5}
												color="inherit"
											/>
											Signing out...
										</>
									) : (
										<>
											<LogoutOutlinedIcon sx={{ fontSize: 17 }} />
											Sign out
										</>
									)}
								</Button>
							</div>
						</div>
					</section>
				</div>
			)}
		</Layout>
	);
}

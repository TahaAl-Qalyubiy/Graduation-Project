import { useMemo } from "react";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";

import PageHeader from "../components/PageHeader";
import DashboardStats from "../components/DashboardStats";
import TrainingOverview from "../components/TrainingOverview";
import QuickAccessSection from "../components/QuickAccessSection";

import { useAuth } from "../../auth/context/AuthContext";
import { useUsers } from "../hooks/useUsers";
import { useCompanyAssignments } from "../hooks/useCompanyAssignments";
import { useSops } from "../hooks/useSops";

import { getApiErrorMessage } from "../../../utils/apiError";
import { extractDashboardPayload } from "../utils/assignmentUtils";
import { extractSopsPayload } from "../utils/sopUtils";

function getCompanyName(user) {
	if (!user || typeof user !== "object") return null;

	const candidates = [
		user.company?.name,
		user.company_name,
		user.companyName,
		user.organization?.name,
		user.organization_name,
		user.organizationName,
	];

	for (const candidate of candidates) {
		if (typeof candidate === "string" && candidate.trim()) {
			return candidate.trim();
		}
	}

	return null;
}

export default function AdminHomePage() {
	const { user } = useAuth();
	const companyName = getCompanyName(user);

	// 1. Users overview (GET /admin/users)
	const usersQuery = useUsers();

	// 2. Assignments overview (GET /supervisor/dashboard?page=1&page_size=1)
	const assignmentsFilters = useMemo(() => ({ page: 1, page_size: 1 }), []);
	const assignmentsQuery = useCompanyAssignments(assignmentsFilters);

	// 3. SOP documents overview (GET /admin/sops)
	const sopsFilters = useMemo(() => ({}), []);
	const sopsQuery = useSops(sopsFilters);

	// Derive Users metrics from data.users
	const usersCounts = useMemo(() => {
		const rawUsers = usersQuery.data?.data?.users;
		const users = Array.isArray(rawUsers) ? rawUsers : [];

		return {
			totalUsers: users.length,
			totalTrainees: users.filter((item) => item?.role === "trainee").length,
			totalSupervisors: users.filter((item) => item?.role === "supervisor")
				.length,
			activeAccounts: users.filter(
				(item) => !item?.pending && item?.is_active === true,
			).length,
		};
	}, [usersQuery.data]);

	const usersStats = {
		...usersCounts,
		isLoading: usersQuery.isLoading,
		isError: usersQuery.isError,
		errorMessage: usersQuery.isError
			? getApiErrorMessage(usersQuery.error)
			: "",
		onRetry: () => usersQuery.refetch(),
	};

	// Derive Assignments metrics from data.total & data.counts
	const dashboardData = useMemo(
		() => extractDashboardPayload(assignmentsQuery.data, 1),
		[assignmentsQuery.data],
	);

	const assignmentsStats = {
		total: dashboardData.total,
		counts: dashboardData.counts,
		isLoading: assignmentsQuery.isLoading,
		isError: assignmentsQuery.isError,
		errorMessage: assignmentsQuery.isError
			? getApiErrorMessage(assignmentsQuery.error)
			: "",
		onRetry: () => assignmentsQuery.refetch(),
	};

	// Derive SOP count from actual returned SOP documents
	const sopsTotal = useMemo(() => {
		const payload = extractSopsPayload(sopsQuery.data);
		return typeof payload.total === "number"
			? payload.total
			: payload.items.length;
	}, [sopsQuery.data]);

	const sopsStats = {
		total: sopsTotal,
		isLoading: sopsQuery.isLoading,
		isError: sopsQuery.isError,
		errorMessage: sopsQuery.isError
			? getApiErrorMessage(sopsQuery.error)
			: "",
		onRetry: () => sopsQuery.refetch(),
	};

	return (
		<>
			<PageHeader
				eyebrow="ADMIN WORKSPACE"
				title="Welcome to Persona"
				description="Oversee your organization's users, training assignments, and standard operating procedures from one central workspace."
				action={
					companyName ? (
						<div className="inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-3.5 py-2 text-xs font-medium text-(--text) shadow-xs">
							<BusinessOutlinedIcon
								sx={{ fontSize: 16 }}
								className="text-(--text2)"
								aria-hidden="true"
							/>
							<span>{companyName}</span>
						</div>
					) : null
				}
			/>

			<DashboardStats
				usersStats={usersStats}
				assignmentsStats={assignmentsStats}
				sopsStats={sopsStats}
			/>

			<TrainingOverview
				total={assignmentsStats.total}
				counts={assignmentsStats.counts}
				isLoading={assignmentsStats.isLoading}
				isError={assignmentsStats.isError}
				errorMessage={assignmentsStats.errorMessage}
				onRetry={assignmentsStats.onRetry}
			/>

			<QuickAccessSection />
		</>
	);
}

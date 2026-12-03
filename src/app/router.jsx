import { createBrowserRouter } from "react-router-dom";

// Public pages
import LandingPage from "../features/landing/LandingPage";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
// Layout & Guards
import AppLayout from "../components/layout/AppLayout";
import AdminLayout from "../components/layout/AdminLayout";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

// Shared pages
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ScenariosPage from "../features/scenarios/pages/ScenariosPage";
import AssignmentsPage from "../features/assignments/pages/AssignmentsPage";
import ProfilePage from "../features/auth/pages/ProfilePage";

// Trainee pages
import LiveSessionPage from "../features/persona-call/pages/LiveSessionPage";
import KnowledgePage from "../features/knowledge/pages/KnowledgePage";
import HistoryPage from "../features/assignments/pages/HistoryPage";

// Admin pages
import AdminHomePage from "../features/admin/pages/AdminHomePage";
import UsersPage from "../features/admin/pages/UsersPage";
import CompanyAssignmentsPage from "../features/admin/pages/CompanyAssignmentsPage";
import SopDocumentsPage from "../features/admin/pages/SopDocumentsPage";

// Error pages
import UnauthorizedPage from "../components/common//UnauthorizedPage";
import NotFoundPage from "../components/common/NotFoundPage";

const router = createBrowserRouter([
	// =========================
	// Public Routes
	// =========================
	{
		path: "/",
		element: <LandingPage />,
	},
	{
		path: "/login",
		element: <LoginPage />,
	},
	{
		path: "/register",
		element: <RegisterPage />,
	},

	// =========================
	// Protected Routes - All Roles
	// =========================
	{
		element: <ProtectedRoute />,
		children: [
			// Shared routes
			{
				path: "/profile",
				element: <ProfilePage />,
			},
			{
				path: "/assignments",
				element: <AssignmentsPage />,
			},

			// =========================
			// Supervisor Only
			// =========================
			{
				element: <ProtectedRoute allowedRoles={["supervisor"]} />,
				children: [
					{
						path: "/dashboard",
						element: <DashboardPage />,
					},
					{
						path: "/scenarios",
						element: <ScenariosPage />,
					},
					{
						path: "/scenarios/new",
						element: <ScenariosPage />,
					},
					{
						path: "/scenarios/:scenarioId/edit",
						element: <ScenariosPage />,
					},
				],
			},

			// =========================
			// Trainee Only
			// =========================
			{
				element: <ProtectedRoute allowedRoles={["trainee"]} />,
				children: [
					{
						path: "/assignments/:assignmentId/session",
						element: <LiveSessionPage />,
					},
					{
						path: "/history",
						element: <HistoryPage />,
					},
					{
						path: "/knowledge",
						element: <KnowledgePage />,
					},
				],
			},

			// =========================
			// Admin Only
			// =========================
			{
				element: <ProtectedRoute allowedRoles={["admin"]} />,
				children: [
					{
						path: "/admin",
						element: <AdminLayout />,
						children: [
							{
								index: true,
								element: <AdminHomePage />,
							},
							{
								path: "users",
								element: <UsersPage />,
							},
							{
								path: "scenarios",
								element: <ScenariosPage />,
							},
							{
								path: "assignments",
								element: <CompanyAssignmentsPage />,
							},
							{
								path: "sop-documents",
								element: <SopDocumentsPage />,
							},
						],
					},
				],
			},
		],
	},

	// =========================
	// Error Routes
	// =========================
	{
		path: "/unauthorized",
		element: <UnauthorizedPage />,
	},
	{
		path: "*",
		element: <NotFoundPage />,
	},
]);

export default router;

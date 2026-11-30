import { createBrowserRouter } from "react-router-dom";

// Public pages
import LandingPage from "../features/landing/pages/LandingPage";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage";

// Layout & Guards
import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";

// Shared pages
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ScenariosPage from "../features/scenarios/pages/ScenariosPage";
import AssignmentsPage from "../features/assignments/pages/AssignmentsPage";
import ProfilePage from "../features/profile/pages/ProfilePage";

// Trainee pages
import LiveSessionPage from "../features/persona-call/pages/LiveSessionPage";
import KnowledgePage from "../features/knowledge/pages/KnowledgePage";
import HistoryPage from "../features/history/pages/HistoryPage";

// Admin pages
import UsersPage from "../features/admin/pages/UsersPage";

// Error pages
import UnauthorizedPage from "../pages/UnauthorizedPage";
import NotFoundPage from "../pages/NotFoundPage";

const router = createBrowserRouter([
	// Public Routes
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
	{
		path: "/forgot-password",
		element: <ForgotPasswordPage />,
	},

	// Authenticated Routes - All Roles
	{
		element: <ProtectedRoute />,
		children: [
			{
				element: <AppLayout />,
				children: [
					{
						path: "/profile",
						element: <ProfilePage />,
					},
				],
			},
		],
	},

	// Supervisor + Admin
	{
		element: <ProtectedRoute allowedRoles={["supervisor", "admin"]} />,
		children: [
			{
				element: <AppLayout />,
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
						path: "/assignments",
						element: <AssignmentsPage />,
					},
				],
			},
		],
	},

	// Supervisor Only
	{
		element: <ProtectedRoute allowedRoles={["supervisor"]} />,
		children: [
			{
				element: <AppLayout />,
				children: [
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
		],
	},

	// Trainee Only
	{
		element: <ProtectedRoute allowedRoles={["trainee"]} />,
		children: [
			{
				element: <AppLayout />,
				children: [
					{
						path: "/assignments",
						element: <AssignmentsPage />,
					},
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
		],
	},

	// Admin Only
	{
		element: <ProtectedRoute allowedRoles={["admin"]} />,
		children: [
			{
				element: <AppLayout />,
				children: [
					{
						path: "/users",
						element: <UsersPage />,
					},
				],
			},
		],
	},

	// Unauthorized
	{
		path: "/unauthorized",
		element: <UnauthorizedPage />,
	},

	// Not Found
	{
		path: "*",
		element: <NotFoundPage />,
	},
]);

export default router;

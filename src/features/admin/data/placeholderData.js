/*
 * Static placeholder data used only for UI development.
 * Replace with real API data during integration.
 */

// Current Admin
export const currentAdmin = {
	name: "Name Surname",
	email: "email@example.com",
};

// Dashboard Statistics
export const adminStats = [
	{ label: "Total Trainees", value: "128" },
	{ label: "Total Supervisors", value: "24" },
	{ label: "Active Programs", value: "85%" },
];

// Dashboard Navigation Cards
export const adminNavCards = [
	{
		title: "Users Management Page",
		to: "/admin/users",
	},
	{
		title: "Company Assignment Dashboard Page",
		to: "/admin/assignments",
	},
	{
		title: "SOP Document Library",
		to: "/admin/sop-documents",
	},
];

// Users Table
export const users = [
	{
		id: 334,
		name: "Full name",
		email: "name@relume.io",
		role: "Trainee",
		status: "Active",
	},
	{
		id: 342,
		name: "Full name",
		email: "name@relume.io",
		role: "Supervisor",
		status: "Active",
	},
	{
		id: 345,
		name: "Full name",
		email: "name@relume.io",
		role: "Trainee",
		status: "Active",
	},
	{
		id: 347,
		name: "Full name",
		email: "name@relume.io",
		role: "Admin",
		status: "Active",
	},
	{
		id: 346,
		name: "Full name",
		email: "name@relume.io",
		role: "Supervisor",
		status: "Disabled",
	},
	{
		id: 349,
		name: "Full name",
		email: "name@relume.io",
		role: "Trainee",
		status: "Active",
	},
];

// Assignments Table
export const assignments = [
	{
		id: 1,
		trainee: "Full name",
		scenario: "title",
		status: "Completed",
		date: "Jan 11, 2026",
	},
	{
		id: 2,
		trainee: "Full name",
		scenario: "title",
		status: "In Progress",
		date: "Jan 11, 2026",
	},
	{
		id: 3,
		trainee: "Full name",
		scenario: "title",
		status: "In Progress",
		date: "Jan 11, 2026",
	},
	{
		id: 4,
		trainee: "Full name",
		scenario: "title",
		status: "Completed",
		date: "Jan 11, 2026",
	},
	{
		id: 5,
		trainee: "Full name",
		scenario: "title",
		status: "Completed",
		date: "Jan 11, 2026",
	},
	{
		id: 6,
		trainee: "Full name",
		scenario: "title",
		status: "In Progress",
		date: "Jan 11, 2026",
	},
];

// SOP Documents
const sopDescription =
	"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.";

export const sopDocuments = Array.from({ length: 6 }, (_, index) => ({
	id: index + 1,
	name: "Document name",
	uploadedAt: "11 Jan 2022",
	category: "Category",
	description: sopDescription,
}));

// SOP Status Options
export const sopStatusOptions = ["Draft", "Published", "Archived"];

// Shared Page Description
export const pageDescription =
	"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.";

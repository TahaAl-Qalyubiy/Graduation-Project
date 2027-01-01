export function extractCurrentUser(response) {
	if (!response || typeof response !== "object") return null;

	const rawData =
		response.data && typeof response.data === "object"
			? response.data
			: response;

	const candidate =
		rawData.user && typeof rawData.user === "object" ? rawData.user : rawData;

	if (!candidate || typeof candidate !== "object") return null;

	const companyObj =
		candidate.company && typeof candidate.company === "object"
			? candidate.company
			: null;

	const companyId =
		companyObj?.id ?? candidate.company_id ?? candidate.companyId ?? null;

	const companyName =
		(typeof companyObj?.name === "string" && companyObj.name.trim()) ||
		(typeof candidate.company_name === "string" &&
			candidate.company_name.trim()) ||
		(typeof candidate.companyName === "string" &&
			candidate.companyName.trim()) ||
		null;

	const normalizedRole =
		typeof candidate.role === "string" && candidate.role.trim()
			? candidate.role.trim().toLowerCase()
			: null;

	return {
		id: candidate.id ?? null,
		name:
			typeof candidate.name === "string" && candidate.name.trim()
				? candidate.name.trim()
				: null,
		email:
			typeof candidate.email === "string" && candidate.email.trim()
				? candidate.email.trim()
				: null,
		role: normalizedRole,
		company:
			companyId || companyName
				? {
						id: companyId,
						name: companyName,
					}
				: null,
	};
}

export function getUserInitials(name, email) {
	if (typeof name === "string" && name.trim()) {
		const parts = name.trim().split(/\s+/).filter(Boolean);
		if (parts.length >= 2) {
			return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
		}
		return parts[0].slice(0, 2).toUpperCase();
	}

	if (typeof email === "string" && email.trim()) {
		return email.trim().slice(0, 2).toUpperCase();
	}

	return "U";
}

export function formatRoleLabel(role) {
	if (typeof role !== "string" || !role.trim()) return "User";

	const normalized = role.trim().toLowerCase();
	if (normalized === "admin") return "Admin";
	if (normalized === "supervisor") return "Supervisor";
	if (normalized === "trainee") return "Trainee";

	return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function getRoleBadgeClasses(role) {
	const normalized = typeof role === "string" ? role.trim().toLowerCase() : "";

	switch (normalized) {
		case "admin":
			return "border-(--assignment-in-progress-border) bg-(--assignment-in-progress-bg) text-(--assignment-in-progress-text)";
		case "supervisor":
			return "border-(--status-draft-border) bg-(--status-draft-bg) text-(--status-draft-text)";
		case "trainee":
			return "border-(--assignment-completed-border) bg-(--assignment-completed-bg) text-(--assignment-completed-text)";
		default:
			return "border-(--border) bg-(--surface-2) text-(--text2)";
	}
}

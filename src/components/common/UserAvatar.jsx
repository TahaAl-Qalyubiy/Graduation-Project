import { getUserInitials } from "../../features/auth/utils/profileUtils";

const sizes = {
	sm: "h-8 w-8 text-xs",
	md: "h-9 w-9 text-xs",
	lg: "h-12 w-12 text-base",
	xl: "h-16 w-16 text-xl",
};

export default function UserAvatar({
	name,
	email,
	size = "md",
	className = "",
}) {
	const initials = getUserInitials(name, email);
	const sizeClass = sizes[size] ?? sizes.md;

	return (
		<span
			aria-hidden="true"
			className={`inline-flex shrink-0 items-center justify-center rounded-full border border-(--border) bg-(--btn-primary-bg) font-semibold tracking-wide text-(--btn-primary-text) select-none ${sizeClass} ${className}`}
		>
			{initials}
		</span>
	);
}

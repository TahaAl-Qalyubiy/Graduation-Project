import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

import { useTheme } from "../../context/themeContext";

export default function ThemeToggle({
	variant = "pill",
	className = "",
	onToggle,
}) {
	const { isDark, toggleTheme } = useTheme();

	const label = isDark ? "Light Mode" : "Dark Mode";
	const ariaLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

	const handleClick = () => {
		toggleTheme();
		onToggle?.();
	};

	if (variant === "menuItem") {
		return (
			<button
				type="button"
				role="menuitem"
				onClick={handleClick}
				aria-label={ariaLabel}
				title={ariaLabel}
				className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-(--text) transition-colors hover:bg-(--surface-2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${className}`}
			>
				{isDark ? (
					<LightModeOutlinedIcon sx={{ fontSize: 18 }} className="text-(--text2)" />
				) : (
					<DarkModeOutlinedIcon sx={{ fontSize: 18 }} className="text-(--text2)" />
				)}
				<span>{label}</span>
			</button>
		);
	}

	if (variant === "icon") {
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={ariaLabel}
				title={label}
				className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--surface) text-(--text) transition-colors hover:bg-(--surface-2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${className}`}
			>
				{isDark ? (
					<LightModeOutlinedIcon sx={{ fontSize: 19 }} />
				) : (
					<DarkModeOutlinedIcon sx={{ fontSize: 19 }} />
				)}
			</button>
		);
	}

	return (
		<button
			type="button"
			onClick={handleClick}
			aria-label={ariaLabel}
			title={ariaLabel}
			className={`inline-flex items-center gap-2 rounded-xl border border-(--border) bg-(--surface) px-3 py-2 text-xs font-medium text-(--text) transition-colors hover:bg-(--surface-2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) ${className}`}
		>
			{isDark ? (
				<LightModeOutlinedIcon sx={{ fontSize: 16 }} />
			) : (
				<DarkModeOutlinedIcon sx={{ fontSize: 16 }} />
			)}
			<span>{label}</span>
		</button>
	);
}

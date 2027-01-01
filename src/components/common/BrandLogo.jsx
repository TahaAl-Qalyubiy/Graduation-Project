import { Link } from "react-router-dom";
import Logo from "../../assets/img/Logo.png";

const sizeMap = {
	sm: {
		box: "h-8 w-8 p-1 rounded-lg",
		title: "text-base",
		subtitle: "text-[10px]",
	},
	md: {
		box: "h-9 w-9 p-1 rounded-xl",
		title: "text-lg",
		subtitle: "text-[11px]",
	},
	lg: {
		box: "h-10 w-10 p-1.5 rounded-xl",
		title: "text-xl",
		subtitle: "text-xs",
	},
};

export default function BrandLogo({
	to,
	size = "md",
	collapsed = false,
	roleBadge = "",
	subtitle = "",
	onClick,
	className = "",
}) {
	const sizing = sizeMap[size] ?? sizeMap.md;

	const content = (
		<span
			className={`inline-flex min-w-0 items-center ${
				collapsed ? "justify-center" : "gap-2.5"
			} ${className}`}
		>
			<span
				className={`inline-flex shrink-0 items-center justify-center border border-(--border)/70 bg-(--bg) shadow-xs ${sizing.box}`}
			>
				<img
					src={Logo}
					alt="Persona"
					className="h-full w-full object-contain"
				/>
			</span>

			{!collapsed && (
				<span className="min-w-0 leading-tight">
					<span className="flex items-center gap-2">
						<span
							className={`truncate font-bold tracking-tight text-(--text) ${sizing.title}`}
						>
							Persona
						</span>

						{roleBadge && (
							<span className="inline-flex shrink-0 items-center rounded-md border border-(--border) bg-(--surface-2) px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-(--text2) uppercase">
								{roleBadge}
							</span>
						)}
					</span>

					{subtitle && (
						<span
							className={`mt-0.5 block truncate text-(--text2) ${sizing.subtitle}`}
						>
							{subtitle}
						</span>
					)}
				</span>
			)}
		</span>
	);

	if (to) {
		return (
			<Link
				to={to}
				onClick={onClick}
				aria-label="Persona home"
				title={collapsed ? "Persona" : undefined}
				className="inline-flex min-w-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
			>
				{content}
			</Link>
		);
	}

	return content;
}

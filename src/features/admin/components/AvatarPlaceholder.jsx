import { ImageIcon } from "./icons";

const sizes = {
	sm: { box: "h-8 w-8", icon: 14 },
	md: { box: "h-9 w-9", icon: 14 },
	lg: { box: "h-12 w-12", icon: 18 },
};

export default function AvatarPlaceholder({ size = "md", className = "" }) {
	const s = sizes[size] ?? sizes.md;
	return (
		<span
			className={`inline-flex shrink-0 items-center justify-center rounded-full bg-(--surface-2) text-(--text2) ${s.box} ${className}`}
		>
			<ImageIcon size={s.icon} />
		</span>
	);
}

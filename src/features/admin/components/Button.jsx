const variants = {
	primary:
		"rounded-md bg-(--primary) px-5 py-2.5 text-white hover:bg-(--primary-hover)",

	pill: "rounded-full bg-(--surface-2) px-6 py-2 font-semibold text-(--text) hover:brightness-95",

	pillLight:
		"rounded-full border border-(--border) bg-(--surface) px-6 py-2 font-semibold text-(--text) hover:bg-(--surface-2)",

	outline:
		"border border-(--border) bg-(--surface) px-4 py-2 text-(--text) hover:bg-(--surface-2)",
};

export default function Button({
	variant = "outline",
	className = "",
	type = "button",
	disabled = false,
	...props
}) {
	const variantStyles = variants[variant] ?? variants.outline;

	return (
		<button
			type={type}
			disabled={disabled}
			className={`
        inline-flex items-center justify-center gap-2
        text-sm transition
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles}
        ${className}
      `}
			{...props}
		/>
	);
}

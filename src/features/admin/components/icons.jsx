const base = {
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
};

const Svg = ({ size = 20, className = "", children, ...rest }) => (
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		aria-hidden="true"
		className={className}
		{...base}
		{...rest}
	>
		{children}
	</svg>
);

export const SearchIcon = (p) => (
	<Svg {...p}>
		<circle cx="11" cy="11" r="7" />
		<path d="m20 20-3.5-3.5" />
	</Svg>
);

export const HomeIcon = (p) => (
	<Svg {...p}>
		<path d="M3 10.5 12 3l9 7.5" />
		<path d="M5 9.5V21h5v-6h4v6h5V9.5" />
	</Svg>
);

export const DocumentIcon = (p) => (
	<Svg {...p}>
		<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
		<path d="M14 3v5h5" />
		<path d="M9 13h6M9 17h6" />
	</Svg>
);

export const PieChartIcon = (p) => (
	<Svg {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 3v9h9" />
	</Svg>
);

export const UsersIcon = (p) => (
	<Svg {...p}>
		<rect x="3" y="3" width="18" height="18" rx="2" />
		<circle cx="12" cy="10" r="3" />
		<path d="M7 21v-1a5 5 0 0 1 10 0v1" />
	</Svg>
);

export const MoreIcon = (p) => (
	<Svg {...p} fill="currentColor" stroke="none">
		<circle cx="5" cy="12" r="1.8" />
		<circle cx="12" cy="12" r="1.8" />
		<circle cx="19" cy="12" r="1.8" />
	</Svg>
);

export const FilterIcon = (p) => (
	<Svg {...p}>
		<path d="M4 7h16M7 12h10M10 17h4" />
	</Svg>
);

export const ChevronLeftIcon = (p) => (
	<Svg {...p}>
		<path d="m15 18-6-6 6-6" />
	</Svg>
);

export const ChevronRightIcon = (p) => (
	<Svg {...p}>
		<path d="m9 18 6-6-6-6" />
	</Svg>
);

export const ChevronDownIcon = (p) => (
	<Svg {...p}>
		<path d="m6 9 6 6 6-6" />
	</Svg>
);

export const ArrowDownIcon = (p) => (
	<Svg {...p}>
		<path d="M12 5v14M6 13l6 6 6-6" />
	</Svg>
);

export const CloseIcon = (p) => (
	<Svg {...p}>
		<path d="M6 6l12 12M18 6 6 18" />
	</Svg>
);

export const MenuIcon = (p) => (
	<Svg {...p}>
		<path d="M4 6h16M4 12h16M4 18h16" />
	</Svg>
);

export const PlusIcon = (p) => (
	<Svg {...p}>
		<path d="M12 5v14M5 12h14" />
	</Svg>
);

export const ImageIcon = (p) => (
	<Svg {...p}>
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="m3 16 5-5 4 4 3-3 6 6" />
	</Svg>
);

export const CubeIcon = (p) => (
	<Svg {...p}>
		<path d="m12 2 9 5v10l-9 5-9-5V7z" />
		<path d="m3 7 9 5 9-5M12 12v10" />
	</Svg>
);

export const FileUploadIcon = (p) => (
	<Svg {...p}>
		<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
		<path d="M14 3v5h5M10 13h4M10 16h3" />
	</Svg>
);

export const CheckCircleIcon = (p) => (
	<Svg {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="m8 12 3 3 5-6" />
	</Svg>
);

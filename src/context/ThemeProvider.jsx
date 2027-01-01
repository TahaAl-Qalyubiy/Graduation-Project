import { useCallback, useEffect, useMemo, useState } from "react";
import {
	ThemeProvider as MuiThemeProvider,
	createTheme,
} from "@mui/material/styles";
import { THEME_STORAGE_KEY, ThemeContext } from "./themeContext";

function getInitialTheme() {
	if (typeof window === "undefined") return "light";

	try {
		const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === "dark" || saved === "light") {
			return saved;
		}
	} catch {
		// Ignore storage access errors
	}

	return "light";
}

export default function ThemeProvider({ children }) {
	const [theme, setThemeState] = useState(getInitialTheme);
	const isDark = theme === "dark";

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDark);

		try {
			window.localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {
			// Ignore storage write errors
		}
	}, [isDark, theme]);

	const setTheme = useCallback((nextTheme) => {
		setThemeState(nextTheme === "dark" ? "dark" : "light");
	}, []);

	const toggleTheme = useCallback(() => {
		setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
	}, []);

	const muiTheme = useMemo(
		() =>
			createTheme({
				palette: {
					mode: isDark ? "dark" : "light",
					primary: {
						main: isDark ? "#a0b1b1" : "#2a3d3d",
					},
					secondary: {
						main: "#3e5a5a",
					},
					background: {
						default: isDark ? "#202929" : "#f5f5f0",
						paper: isDark ? "#263535" : "#ffffff",
					},
					text: {
						primary: isDark ? "#f2f5f5" : "#202929",
						secondary: isDark ? "#a0b1b1" : "#5a6b68",
					},
					divider: isDark ? "#405656" : "#d5e0d9",
				},
			}),
		[isDark],
	);

	const contextValue = useMemo(
		() => ({
			theme,
			isDark,
			setTheme,
			toggleTheme,
		}),
		[theme, isDark, setTheme, toggleTheme],
	);

	return (
		<ThemeContext.Provider value={contextValue}>
			<MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
		</ThemeContext.Provider>
	);
}

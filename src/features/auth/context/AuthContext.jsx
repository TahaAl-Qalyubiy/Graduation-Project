import { createContext, useContext, useState, useEffect } from "react";

import { useQueryClient } from "@tanstack/react-query";

import { clearAccessToken } from "../../../lib/tokenManager";
import { registerLogoutHandler } from "../../../lib/authEvents";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	const queryClient = useQueryClient();

	const isAuthenticated = Boolean(user);

	useEffect(() => {
		const unregister = registerLogoutHandler(() => {
			clearAccessToken();

			setUser(null);
			setIsLoading(false);

			queryClient.cancelQueries();
			queryClient.clear();

			window.location.replace("/login");
		});

		return unregister;
	}, [queryClient]);

	return (
		<AuthContext.Provider
			value={{
				user,
				setUser,
				isAuthenticated,
				isLoading,
				setIsLoading,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => {
	const context = useContext(AuthContext);

	if (!context) {
		throw new Error("useAuth must be used within AuthProvider");
	}

	return context;
};

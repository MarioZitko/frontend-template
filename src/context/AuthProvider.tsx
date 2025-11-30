import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import type { User, AuthTokens } from "@/api/auth/auth.types";
import { authApi } from "@/api/auth/auth.api";
import type { AuthProviderProps } from "./authcontext.types";

export function AuthProvider({ children }: AuthProviderProps) {
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		checkAuth();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const checkAuth = async () => {
		const accessToken = localStorage.getItem("accessToken");

		if (!accessToken) {
			setIsLoading(false);
			return;
		}

		try {
			const userData = await authApi.getCurrentUser();
			setUser(userData);
		} catch {
			clearAuth();
		} finally {
			setIsLoading(false);
		}
	};

	const login = async (email: string, password: string) => {
		const response = await authApi.login({ email, password });
		setTokens(response.tokens);
		setUser(response.user);
	};

	const register = async (email: string, password: string, name: string) => {
		const response = await authApi.register({ email, password, name });
		setTokens(response.tokens);
		setUser(response.user);
	};

	const logout = async () => {
		try {
			await authApi.logout();
		} finally {
			clearAuth();
		}
	};

	const setTokens = (tokens: AuthTokens) => {
		localStorage.setItem("accessToken", tokens.accessToken);
		localStorage.setItem("refreshToken", tokens.refreshToken);
	};

	const clearAuth = () => {
		localStorage.removeItem("accessToken");
		localStorage.removeItem("refreshToken");
		setUser(null);
	};

	return (
		<AuthContext.Provider
			value={{
				user,
				isAuthenticated: !!user,
				isLoading,
				login,
				register,
				logout,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}

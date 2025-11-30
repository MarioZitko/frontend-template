import type { RouteObject } from "react-router";
import PublicRoute from "./PublicRoute";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import LandingPage from "@/pages/LandingPage";

export const authRoutes: RouteObject[] = [
	{
		index: true,
		element: (
			<PublicRoute>
				<LandingPage />
			</PublicRoute>
		),
	},
	{
		path: "login",
		element: (
			<PublicRoute>
				<LoginPage />
			</PublicRoute>
		),
	},
	{
		path: "register",
		element: (
			<PublicRoute>
				<RegisterPage />
			</PublicRoute>
		),
	},
];

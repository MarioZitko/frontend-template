import { createBrowserRouter } from "react-router";
import ProtectedRoute from "./ProtectedRoute";
import RootLayout from "@/components/layout/RootLayout";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ErrorPage from "@/pages/error/ErrorPage";
import NotFoundPage from "@/pages/error/NotFoundPage";

import { authRoutes } from "./AuthRoutes";
import { dashboardRoutes } from "./DashboardRoutes";
import { administrationRoutes } from "./AdministrationRoutes";
import { moduleRoutes } from "./ModuleRoutes";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <RootLayout />,
		errorElement: <ErrorPage />,
		children: [
			...authRoutes,
			{
				path: "/",
				element: (
					<ProtectedRoute>
						<DashboardLayout />
					</ProtectedRoute>
				),
				children: [
					...dashboardRoutes,
					...administrationRoutes,
					...moduleRoutes,
				],
			},
			{
				path: "*",
				element: <NotFoundPage />,
			},
		],
	},
]);

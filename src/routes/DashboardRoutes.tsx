import type { RouteObject } from "react-router";
import DashboardPage from "@/pages/dashboard/DashboardPage";

export const dashboardRoutes: RouteObject[] = [
	{
		path: "dashboard",
		element: <DashboardPage />,
	},
];

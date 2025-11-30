import type { RouteObject } from "react-router";
import UsersPage from "@/pages/users/UsersPage";
import AddUserPage from "@/pages/users/AddUserPage";
import EditUserPage from "@/pages/users/EditUserPage";

export const administrationRoutes: RouteObject[] = [
	{
		path: "users",
		element: <UsersPage />,
	},
	{
		path: "users/add",
		element: <AddUserPage />,
	},
	{
		path: "users/:id/edit",
		element: <EditUserPage />,
	},
];

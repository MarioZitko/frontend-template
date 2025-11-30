import { Outlet } from "react-router";
import { Sidebar } from "@/components/navigation/Sidebar";
import { Navbar } from "@/components/navigation/Navbar";
import { useState } from "react";

export default function DashboardLayout() {
	const [sidebarOpen, setSidebarOpen] = useState(true);

	return (
		<div className="min-h-screen bg-background">
			<Sidebar
				isOpen={sidebarOpen}
				onToggle={() => setSidebarOpen(!sidebarOpen)}
			/>

			<div
				className={`transition-all duration-300 ${
					sidebarOpen ? "lg:ml-64" : "lg:ml-16"
				}`}
			>
				<Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

				<main className="p-6">
					<Outlet />
				</main>
			</div>
		</div>
	);
}

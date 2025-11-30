import { Link, useLocation } from "react-router";
import {
	LayoutDashboard,
	Users,
	Settings,
	LogOut,
	ChevronLeft,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import type { NavItem, SidebarProps } from "./navigation.types";

const navItems: NavItem[] = [
	{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
	{ label: "Users", href: "/users", icon: Users },
	{ label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
	const location = useLocation();
	const { logout } = useAuth();

	return (
		<>
			{/* Mobile overlay */}
			{isOpen && (
				<div
					className="fixed inset-0 bg-black/50 lg:hidden z-40"
					onClick={onToggle}
				/>
			)}

			{/* Sidebar */}
			<aside
				className={cn(
					"fixed top-0 left-0 h-full bg-card border-r z-50 transition-all duration-300",
					isOpen ? "w-64" : "w-16",
					"lg:translate-x-0",
					isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
				)}
			>
				{/* Header */}
				<div className="h-16 flex items-center justify-between px-4 border-b">
					{isOpen && <h1 className="font-bold text-xl">App Name</h1>}
					<button
						onClick={onToggle}
						className="p-2 hover:bg-accent rounded-lg transition-colors"
					>
						<ChevronLeft
							className={cn(
								"w-5 h-5 transition-transform",
								!isOpen && "rotate-180"
							)}
						/>
					</button>
				</div>

				{/* Navigation */}
				<nav className="p-4 space-y-2">
					{navItems.map((item) => {
						const Icon = item.icon;
						const isActive =
							location.pathname === item.href ||
							location.pathname.startsWith(item.href + "/");

						return (
							<Link
								key={item.href}
								to={item.href}
								className={cn(
									"flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
									isActive
										? "bg-primary text-primary-foreground"
										: "hover:bg-accent",
									!isOpen && "justify-center"
								)}
							>
								<Icon className="w-5 h-5 shrink-0" />
								{isOpen && <span>{item.label}</span>}
							</Link>
						);
					})}
				</nav>

				{/* Logout */}
				<div className="absolute bottom-0 left-0 right-0 p-4 border-t">
					<button
						onClick={() => logout()}
						className={cn(
							"flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors w-full",
							!isOpen && "justify-center"
						)}
					>
						<LogOut className="w-5 h-5 shrink-0" />
						{isOpen && <span>Logout</span>}
					</button>
				</div>
			</aside>
		</>
	);
}

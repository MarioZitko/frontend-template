import { Menu, Bell, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { NavbarProps } from "./navigation.types";

export function Navbar({ onMenuClick }: NavbarProps) {
	const { user, logout } = useAuth();

	return (
		<header className="h-16 border-b bg-card flex items-center justify-between px-6 sticky top-0 z-30">
			{/* Left side */}
			<div className="flex items-center gap-4">
				<Button
					variant="ghost"
					size="icon"
					onClick={onMenuClick}
					className="lg:hidden"
				>
					<Menu className="w-5 h-5" />
				</Button>

				{/* Optional: Breadcrumbs can go here */}
			</div>

			{/* Right side */}
			<div className="flex items-center gap-4">
				{/* Optional: Notifications */}
				<Button variant="ghost" size="icon">
					<Bell className="w-5 h-5" />
				</Button>

				{/* User menu */}
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" className="gap-2">
							<User className="w-5 h-5" />
							<span className="hidden md:inline">
								{user?.name || user?.email}
							</span>
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" className="w-56">
						<DropdownMenuLabel>My Account</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem>Profile</DropdownMenuItem>
						<DropdownMenuItem>Settings</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem onClick={() => logout()}>
							Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	);
}

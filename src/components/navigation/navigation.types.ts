import type { LucideIcon } from "lucide-react";

export interface NavItem {
	label: string;
	href: string;
	icon: LucideIcon;
}

export interface SidebarProps {
	isOpen: boolean;
	onToggle: () => void;
}

export interface NavbarProps {
	onMenuClick: () => void;
}

import { Navigate } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { LoadingOverlay } from "@/components/layout/loading-overlay";

interface PublicRouteProps {
	children: React.ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
	const { isAuthenticated, isLoading } = useAuth();

	if (isLoading) {
		return <LoadingOverlay />;
	}

	if (isAuthenticated) {
		return <Navigate to="/dashboard" replace />;
	}

	return <>{children}</>;
}

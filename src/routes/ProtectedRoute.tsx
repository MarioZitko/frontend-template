import { Navigate, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { LoadingOverlay } from "@/components/layout/loading-overlay";

interface ProtectedRouteProps {
	children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
	const { isAuthenticated, isLoading } = useAuth();
	const location = useLocation();

	if (isLoading) {
		return <LoadingOverlay message="Verifying authentication..." />;
	}

	if (!isAuthenticated) {
		return <Navigate to="/login" state={{ from: location }} replace />;
	}

	return <>{children}</>;
}

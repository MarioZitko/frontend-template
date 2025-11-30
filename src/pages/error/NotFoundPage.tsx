import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFoundPage() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div className="mx-auto max-w-md text-center">
				<h1 className="text-6xl font-bold">404</h1>
				<p className="mt-4 text-xl text-muted-foreground">Page not found</p>
				<p className="mt-2 text-sm text-muted-foreground">
					The page you are looking for doesn't exist or has been moved.
				</p>
				<Button asChild className="mt-6">
					<Link to="/">
						<Home className="mr-2 h-4 w-4" />
						Go Home
					</Link>
				</Button>
			</div>
		</div>
	);
}

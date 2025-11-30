import { useRouteError, isRouteErrorResponse, Link } from "react-router";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home } from "lucide-react";

export default function ErrorPage() {
	const error = useRouteError();

	let errorMessage = "An unexpected error occurred";
	let errorStatus = 500;

	if (isRouteErrorResponse(error)) {
		errorMessage = error.statusText || error.data?.message || errorMessage;
		errorStatus = error.status;
	} else if (error instanceof Error) {
		errorMessage = error.message;
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-background">
			<div className="mx-auto max-w-md text-center">
				<AlertCircle className="mx-auto h-12 w-12 text-destructive" />
				<h1 className="mt-4 text-4xl font-bold">{errorStatus}</h1>
				<p className="mt-2 text-lg text-muted-foreground">{errorMessage}</p>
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

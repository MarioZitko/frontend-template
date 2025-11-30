import { Loader2 } from "lucide-react";

interface LoadingOverlayProps {
	fullScreen?: boolean;
	message?: string;
}

export function LoadingOverlay({
	fullScreen = true,
	message,
}: LoadingOverlayProps) {
	const containerClasses = fullScreen
		? "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
		: "flex items-center justify-center p-8";

	return (
		<div className={containerClasses}>
			<div className="flex flex-col items-center gap-4">
				<Loader2 className="h-8 w-8 animate-spin text-primary" />
				{message && <p className="text-sm text-muted-foreground">{message}</p>}
			</div>
		</div>
	);
}

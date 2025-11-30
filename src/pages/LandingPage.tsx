import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

export default function LandingPage() {
	return (
		<div className="min-h-screen bg-background">
			{/* Header */}
			<header className="border-b">
				<div className="container mx-auto px-4 h-16 flex items-center justify-between">
					<h1 className="text-xl font-bold">App Name</h1>
					<div className="flex items-center gap-4">
						<Button asChild variant="ghost">
							<Link to="/login">Login</Link>
						</Button>
						<Button asChild>
							<Link to="/register">Get Started</Link>
						</Button>
					</div>
				</div>
			</header>

			{/* Hero Section */}
			<section className="container mx-auto px-4 py-20 md:py-32">
				<div className="max-w-3xl mx-auto text-center space-y-6">
					<h1 className="text-4xl md:text-6xl font-bold tracking-tight">
						Build Something Amazing
					</h1>
					<p className="text-lg md:text-xl text-muted-foreground">
						The modern solution for your business. Fast, reliable, and easy to
						use.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
						<Button asChild size="lg">
							<Link to="/register">
								Get Started
								<ArrowRight className="ml-2 h-4 w-4" />
							</Link>
						</Button>
						<Button asChild variant="outline" size="lg">
							<Link to="/login">Sign In</Link>
						</Button>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className="container mx-auto px-4 py-20 bg-muted/30">
				<div className="max-w-5xl mx-auto">
					<h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
						Why Choose Us
					</h2>
					<div className="grid md:grid-cols-3 gap-8">
						{features.map((feature, index) => (
							<div key={index} className="space-y-2">
								<div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
									<Check className="h-6 w-6 text-primary" />
								</div>
								<h3 className="text-xl font-semibold">{feature.title}</h3>
								<p className="text-muted-foreground">{feature.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="container mx-auto px-4 py-20">
				<div className="max-w-3xl mx-auto text-center space-y-6">
					<h2 className="text-3xl md:text-4xl font-bold">
						Ready to Get Started?
					</h2>
					<p className="text-lg text-muted-foreground">
						Join thousands of users already using our platform.
					</p>
					<Button asChild size="lg">
						<Link to="/register">
							Create Account
							<ArrowRight className="ml-2 h-4 w-4" />
						</Link>
					</Button>
				</div>
			</section>

			{/* Footer */}
			<footer className="border-t mt-20">
				<div className="container mx-auto px-4 py-8">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4">
						<p className="text-sm text-muted-foreground">
							© 2024 App Name. All rights reserved.
						</p>
						<div className="flex gap-6">
							<a
								href="#"
								className="text-sm text-muted-foreground hover:text-foreground"
							>
								Privacy
							</a>
							<a
								href="#"
								className="text-sm text-muted-foreground hover:text-foreground"
							>
								Terms
							</a>
							<a
								href="#"
								className="text-sm text-muted-foreground hover:text-foreground"
							>
								Contact
							</a>
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}

const features = [
	{
		title: "Fast & Reliable",
		description:
			"Built with modern technologies for optimal performance and reliability.",
	},
	{
		title: "Easy to Use",
		description: "Intuitive interface designed for users of all skill levels.",
	},
	{
		title: "Secure",
		description:
			"Your data is protected with industry-standard security measures.",
	},
];

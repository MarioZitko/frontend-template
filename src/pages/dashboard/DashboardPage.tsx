import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Users, Activity, DollarSign, TrendingUp } from "lucide-react";

export default function DashboardPage() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Dashboard</h1>
				<p className="text-muted-foreground">
					Welcome back! Here's your overview.
				</p>
			</div>

			{/* Stats Grid */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				{stats.map((stat, index) => {
					const Icon = stat.icon;
					return (
						<Card key={index}>
							<CardHeader className="flex flex-row items-center justify-between pb-2">
								<CardTitle className="text-sm font-medium">
									{stat.title}
								</CardTitle>
								<Icon className="h-4 w-4 text-muted-foreground" />
							</CardHeader>
							<CardContent>
								<div className="text-2xl font-bold">{stat.value}</div>
								<p className="text-xs text-muted-foreground">
									{stat.description}
								</p>
							</CardContent>
						</Card>
					);
				})}
			</div>

			{/* Content Grid */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
				{/* Recent Activity */}
				<Card className="col-span-4">
					<CardHeader>
						<CardTitle>Recent Activity</CardTitle>
						<CardDescription>Your latest updates and changes</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							{recentActivity.map((activity, index) => (
								<div key={index} className="flex items-center gap-4">
									<div className="h-2 w-2 rounded-full bg-primary" />
									<div className="flex-1">
										<p className="text-sm font-medium">{activity.title}</p>
										<p className="text-xs text-muted-foreground">
											{activity.time}
										</p>
									</div>
								</div>
							))}
						</div>
					</CardContent>
				</Card>

				{/* Quick Stats */}
				<Card className="col-span-3">
					<CardHeader>
						<CardTitle>Quick Stats</CardTitle>
						<CardDescription>Performance at a glance</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							{quickStats.map((stat, index) => (
								<div key={index} className="flex items-center justify-between">
									<span className="text-sm">{stat.label}</span>
									<span className="text-sm font-medium">{stat.value}</span>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}

const stats = [
	{
		title: "Total Users",
		value: "2,543",
		description: "+12% from last month",
		icon: Users,
	},
	{
		title: "Active Now",
		value: "143",
		description: "+5% from last hour",
		icon: Activity,
	},
	{
		title: "Revenue",
		value: "$45,231",
		description: "+20% from last month",
		icon: DollarSign,
	},
	{
		title: "Growth",
		value: "+12.5%",
		description: "+2% from last week",
		icon: TrendingUp,
	},
];

const recentActivity = [
	{ title: "New user registered", time: "2 minutes ago" },
	{ title: "Payment received", time: "15 minutes ago" },
	{ title: "User profile updated", time: "1 hour ago" },
	{ title: "New subscription", time: "3 hours ago" },
];

const quickStats = [
	{ label: "Conversion Rate", value: "3.2%" },
	{ label: "Avg. Session", value: "4m 32s" },
	{ label: "Bounce Rate", value: "42%" },
	{ label: "Page Views", value: "12.4K" },
];

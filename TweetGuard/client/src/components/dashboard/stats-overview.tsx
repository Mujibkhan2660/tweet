import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Search, AlertTriangle, MessageSquare, TrendingUp } from "lucide-react";

export function StatsOverview() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-16 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: "Tweets Analyzed",
      value: stats?.tweetsAnalyzed?.toLocaleString() || "0",
      icon: Search,
      iconBg: "bg-primary-blue/10",
      iconColor: "text-primary-blue",
      change: "+8.2%",
      changeColor: "text-success-green"
    },
    {
      title: "Harmful Content",
      value: stats?.harmfulContent?.toLocaleString() || "0",
      icon: AlertTriangle,
      iconBg: "bg-error-red/10",
      iconColor: "text-error-red",
      change: "-12.5%",
      changeColor: "text-success-green"
    },
    {
      title: "Bot Responses",
      value: stats?.botResponses?.toLocaleString() || "0",
      icon: MessageSquare,
      iconBg: "bg-success-green/10",
      iconColor: "text-success-green",
      change: "+15.3%",
      changeColor: "text-success-green"
    },
    {
      title: "Positive Impact",
      value: `${stats?.positiveImpact || 0}%`,
      icon: TrendingUp,
      iconBg: "bg-success-green/10",
      iconColor: "text-success-green",
      change: "+2.1%",
      changeColor: "text-success-green"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.iconBg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={stat.changeColor}>{stat.change}</span>
                <span className="text-text-secondary ml-1">vs last week</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

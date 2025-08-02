import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function BotPerformance() {
  const { data: performance, isLoading } = useQuery({
    queryKey: ["/api/dashboard/performance"],
    refetchInterval: 30000,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Bot Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 animate-pulse">
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                </div>
                <div className="h-2 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const metrics = [
    {
      label: "Response Accuracy",
      value: `${performance?.accuracy || 96.8}%`,
      progress: performance?.accuracy || 96.8,
      color: "bg-success-green"
    },
    {
      label: "Response Time",
      value: performance?.responseTime || "1.2s avg",
      progress: 85,
      color: "bg-primary-blue"
    },
    {
      label: "User Engagement",
      value: `${performance?.engagement || 78.4}%`,
      progress: performance?.engagement || 78.4,
      color: "bg-success-green"
    }
  ];

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Bot Performance</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">{metric.label}</span>
                <span className="text-sm font-medium text-text-primary">{metric.value}</span>
              </div>
              <Progress
                value={metric.progress}
                className="h-2"
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

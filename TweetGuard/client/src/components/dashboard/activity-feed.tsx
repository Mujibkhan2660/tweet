import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flag, CheckCircle, Info } from "lucide-react";

export function ActivityFeed() {
  const { data: activities, isLoading } = useQuery({
    queryKey: ["/api/dashboard/activity"],
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  if (isLoading) {
    return (
      <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle>Real-time Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse flex items-start space-x-3 p-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const getActivityIcon = (type: string, severity?: string) => {
    switch (type) {
      case "harmful_content":
        return <Flag className="text-error-red h-4 w-4" />;
      case "bot_response":
        return <CheckCircle className="text-success-green h-4 w-4" />;
      default:
        return <Info className="text-warning-orange h-4 w-4" />;
    }
  };

  const getActivityIconBg = (type: string) => {
    switch (type) {
      case "harmful_content":
        return "bg-error-red/10";
      case "bot_response":
        return "bg-success-green/10";
      default:
        return "bg-warning-orange/10";
    }
  };

  const getSeverityBadge = (severity?: string) => {
    if (!severity) return null;
    
    const variants = {
      high: "bg-error-red/10 text-error-red",
      medium: "bg-warning-orange/10 text-warning-orange",
      low: "bg-gray-100 text-gray-600",
      resolved: "bg-success-green/10 text-success-green"
    };

    return (
      <Badge className={variants[severity as keyof typeof variants] || variants.low}>
        {severity.charAt(0).toUpperCase() + severity.slice(1)}
      </Badge>
    );
  };

  return (
    <Card className="xl:col-span-2">
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <CardTitle>Real-time Activity</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success-green rounded-full animate-pulse"></div>
            <span className="text-sm text-text-secondary">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {activities?.length === 0 ? (
            <p className="text-text-secondary text-center py-8">No recent activity</p>
          ) : (
            activities?.map((activity: any) => (
              <div
                key={activity.id}
                className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className={`w-8 h-8 ${getActivityIconBg(activity.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                  {getActivityIcon(activity.type, activity.severity)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-medium text-text-primary">{activity.title}</span>
                    {getSeverityBadge(activity.severity)}
                  </div>
                  <p className="text-sm text-text-secondary mb-2">{activity.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-text-secondary">
                    <span>{activity.user}</span>
                    <span>{new Date(activity.timestamp).toLocaleTimeString()}</span>
                    <Button variant="link" className="text-primary-blue hover:text-primary-blue-dark p-0 h-auto text-xs">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

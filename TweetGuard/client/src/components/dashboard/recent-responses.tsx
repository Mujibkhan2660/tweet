import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, Info } from "lucide-react";

export function RecentResponses() {
  const { data: responses, isLoading } = useQuery({
    queryKey: ["/api/dashboard/responses"],
    refetchInterval: 30000,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Bot Responses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse">
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getClassificationColor = (classification: string) => {
    const colors = {
      hate_speech: "bg-error-red/10 text-error-red",
      cyberbullying: "bg-warning-orange/10 text-warning-orange",
      misinformation: "bg-orange-100 text-orange-800",
      harassment: "bg-red-100 text-red-800"
    };
    return colors[classification as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case "positive":
        return <ThumbsUp className="text-success-green h-4 w-4" />;
      default:
        return <Info className="text-warning-orange h-4 w-4" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "positive":
        return "text-success-green";
      case "educational":
        return "text-warning-orange";
      default:
        return "text-gray-600";
    }
  };

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <CardTitle>Recent Bot Responses</CardTitle>
          <Button variant="link" className="text-primary-blue hover:text-primary-blue-dark">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Original Tweet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Classification
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Bot Response
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Impact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {responses?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-secondary">
                    No bot responses yet
                  </td>
                </tr>
              ) : (
                responses?.map((response: any) => (
                  <tr key={response.id}>
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <p className="text-sm text-text-primary truncate">
                          {response.originalTweet?.content}
                        </p>
                        <p className="text-xs text-text-secondary">
                          @{response.originalTweet?.author}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={getClassificationColor(response.classification)}>
                        {response.classification?.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <p className="text-sm text-text-primary truncate">
                          {response.botResponse}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {getImpactIcon(response.impact)}
                        <span className={`text-sm ml-1 ${getImpactColor(response.impact)}`}>
                          {response.impact?.charAt(0).toUpperCase() + response.impact?.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-secondary">
                      {new Date(response.timestamp).toLocaleTimeString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

import { useQuery } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function FlaggedContent() {
  const { data: flaggedContent, isLoading } = useQuery({
    queryKey: ["/api/flagged-content"],
  });

  const getSeverityColor = (severity: string) => {
    const colors = {
      high: "bg-error-red/10 text-error-red",
      medium: "bg-warning-orange/10 text-warning-orange",
      low: "bg-gray-100 text-gray-600"
    };
    return colors[severity as keyof typeof colors] || colors.low;
  };

  const getClassificationColor = (classification: string) => {
    const colors = {
      hate_speech: "bg-error-red/10 text-error-red",
      cyberbullying: "bg-warning-orange/10 text-warning-orange",
      misinformation: "bg-orange-100 text-orange-800",
      harassment: "bg-red-100 text-red-800"
    };
    return colors[classification as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-text-primary">Flagged Content</h1>

        {isLoading ? (
          <Card className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-64 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Recent Flagged Tweets</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Content
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Author
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Classification
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Severity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Confidence
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {flaggedContent?.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-6 py-8 text-center text-text-secondary">
                          No flagged content found
                        </td>
                      </tr>
                    ) : (
                      flaggedContent?.map((item: any) => (
                        <tr key={item.id}>
                          <td className="px-6 py-4">
                            <div className="max-w-xs">
                              <p className="text-sm text-text-primary truncate">
                                {item.content}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm text-text-primary">{item.author}</p>
                              <p className="text-xs text-text-secondary">@{item.authorHandle}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Badge className={getClassificationColor(item.classification)}>
                              {item.classification?.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <Badge className={getSeverityColor(item.severity)}>
                              {item.severity?.charAt(0).toUpperCase() + item.severity?.slice(1)}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-sm text-text-primary">
                            {item.confidence}%
                          </td>
                          <td className="px-6 py-4 text-sm text-text-secondary">
                            {new Date(item.timestamp).toLocaleString()}
                          </td>
                          <td className="px-6 py-4">
                            <Button variant="outline" size="sm">
                              Review
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}

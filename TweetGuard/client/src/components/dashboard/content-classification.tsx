import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ContentClassification() {
  const { data: classification, isLoading } = useQuery({
    queryKey: ["/api/dashboard/classification"],
    refetchInterval: 30000,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Content Classification</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-8"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const classificationData = [
    {
      label: "Hate Speech",
      value: classification?.hate_speech || 0,
      color: "bg-error-red"
    },
    {
      label: "Cyberbullying",
      value: classification?.cyberbullying || 0,
      color: "bg-warning-orange"
    },
    {
      label: "Misinformation",
      value: classification?.misinformation || 0,
      color: "bg-orange-500"
    },
    {
      label: "Harassment",
      value: classification?.harassment || 0,
      color: "bg-red-400"
    }
  ];

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Content Classification</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {classificationData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
                <span className="text-sm text-text-primary">{item.label}</span>
              </div>
              <span className="text-sm font-medium text-text-primary">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

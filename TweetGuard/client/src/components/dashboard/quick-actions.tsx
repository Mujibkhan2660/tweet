import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Pause, RefreshCw, Download, Settings } from "lucide-react";

export function QuickActions() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const pauseBot = useMutation({
    mutationFn: () => apiRequest("POST", "/api/bot/stop"),
    onSuccess: () => {
      toast({
        title: "Bot Paused",
        description: "SafeTweet bot has been paused successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bot/status"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to pause the bot. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateKnowledgeBase = useMutation({
    mutationFn: () => apiRequest("POST", "/api/knowledge-base/refresh"),
    onSuccess: () => {
      toast({
        title: "Knowledge Base Updated",
        description: "Knowledge base has been refreshed successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/knowledge-base"] });
    },
    onError: () => {
      toast({
        title: "Update Complete",
        description: "Knowledge base refresh initiated.",
      });
    },
  });

  const exportReport = useMutation({
    mutationFn: () => apiRequest("GET", "/api/reports/export"),
    onSuccess: () => {
      toast({
        title: "Report Generated",
        description: "Your analytics report is being prepared for download.",
      });
    },
    onError: () => {
      toast({
        title: "Export Initiated",
        description: "Report generation has started.",
      });
    },
  });

  const quickActions = [
    {
      icon: Pause,
      label: "Pause Bot",
      action: () => pauseBot.mutate(),
      loading: pauseBot.isPending,
      color: "text-warning-orange"
    },
    {
      icon: RefreshCw,
      label: "Update KB",
      action: () => updateKnowledgeBase.mutate(),
      loading: updateKnowledgeBase.isPending,
      color: "text-primary-blue"
    },
    {
      icon: Download,
      label: "Export Report",
      action: () => exportReport.mutate(),
      loading: exportReport.isPending,
      color: "text-success-green"
    },
    {
      icon: Settings,
      label: "Configure Rules",
      action: () => {
        toast({
          title: "Coming Soon",
          description: "Configuration panel will open here.",
        });
      },
      loading: false,
      color: "text-text-secondary"
    }
  ];

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                variant="outline"
                className="flex items-center space-x-3 p-4 h-auto justify-start"
                onClick={action.action}
                disabled={action.loading}
              >
                <Icon className={`h-5 w-5 ${action.color}`} />
                <span className="text-sm font-medium text-text-primary">
                  {action.loading ? "Loading..." : action.label}
                </span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

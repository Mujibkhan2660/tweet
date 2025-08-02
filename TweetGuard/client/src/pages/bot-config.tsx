import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useState, useEffect } from "react";

export default function BotConfig() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [config, setConfig] = useState<any>(null);

  const { data: botConfig, isLoading } = useQuery({
    queryKey: ["/api/bot/config"],
  });

  const updateConfig = useMutation({
    mutationFn: (data: any) => apiRequest("PATCH", "/api/bot/config", data),
    onSuccess: () => {
      toast({
        title: "Configuration Updated",
        description: "Bot configuration has been saved successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bot/config"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update configuration. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (botConfig) {
      setConfig(botConfig);
    }
  }, [botConfig]);

  const handleSave = () => {
    if (config) {
      updateConfig.mutate(config);
    }
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="space-y-6">
          <h1 className="text-2xl font-bold text-text-primary">Bot Configuration</h1>
          <Card className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-64 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary">Bot Configuration</h1>
          <Button onClick={handleSave} disabled={updateConfig.isPending}>
            {updateConfig.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={config?.isActive || false}
                  onCheckedChange={(checked) => 
                    setConfig((prev: any) => ({ ...prev, isActive: checked }))
                  }
                />
                <Label>Bot Active</Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="responseDelay">Response Delay (seconds)</Label>
                <Input
                  id="responseDelay"
                  type="number"
                  value={config?.responseDelay || 300}
                  onChange={(e) => 
                    setConfig((prev: any) => ({ ...prev, responseDelay: parseInt(e.target.value) }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confidenceThreshold">Confidence Threshold (%)</Label>
                <Input
                  id="confidenceThreshold"
                  type="number"
                  min="0"
                  max="100"
                  value={config?.confidenceThreshold || 75}
                  onChange={(e) => 
                    setConfig((prev: any) => ({ ...prev, confidenceThreshold: parseInt(e.target.value) }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxResponses">Max Responses Per Hour</Label>
                <Input
                  id="maxResponses"
                  type="number"
                  value={config?.maxResponsesPerHour || 50}
                  onChange={(e) => 
                    setConfig((prev: any) => ({ ...prev, maxResponsesPerHour: parseInt(e.target.value) }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Content Classifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {['hate_speech', 'cyberbullying', 'misinformation', 'harassment'].map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Switch
                      checked={config?.enabledClassifications?.includes(type) || false}
                      onCheckedChange={(checked) => {
                        const current = config?.enabledClassifications || [];
                        const updated = checked 
                          ? [...current, type]
                          : current.filter((t: string) => t !== type);
                        setConfig((prev: any) => ({ ...prev, enabledClassifications: updated }));
                      }}
                    />
                    <Label>{type.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}

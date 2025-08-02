import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LiveMonitoring() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary">Live Monitoring</h1>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success-green rounded-full animate-pulse"></div>
            <span className="text-sm text-text-secondary">Live Stream Active</span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Real-time Tweet Stream</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-96 flex items-center justify-center text-text-secondary">
              <p>Live monitoring interface will be implemented here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

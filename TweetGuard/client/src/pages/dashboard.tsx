import { MainLayout } from "@/components/layout/main-layout";
import { StatsOverview } from "@/components/dashboard/stats-overview";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ContentClassification } from "@/components/dashboard/content-classification";
import { BotPerformance } from "@/components/dashboard/bot-performance";
import { RecentResponses } from "@/components/dashboard/recent-responses";
import { QuickActions } from "@/components/dashboard/quick-actions";

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <StatsOverview />
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <ActivityFeed />
          
          <div className="space-y-6">
            <ContentClassification />
            <BotPerformance />
          </div>
        </div>

        <RecentResponses />
        
        <QuickActions />
      </div>
    </MainLayout>
  );
}

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import LiveMonitoring from "@/pages/live-monitoring";
import Analytics from "@/pages/analytics";
import KnowledgeBase from "@/pages/knowledge-base";
import BotConfig from "@/pages/bot-config";
import FlaggedContent from "@/pages/flagged-content";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/monitoring" component={LiveMonitoring} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/knowledge-base" component={KnowledgeBase} />
      <Route path="/bot-config" component={BotConfig} />
      <Route path="/flagged-content" component={FlaggedContent} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

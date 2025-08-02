import { Link, useLocation } from "wouter";
import { 
  BarChart3, 
  BookOpen, 
  Flag, 
  Monitor, 
  Settings, 
  Shield, 
  Bot,
  LayoutDashboard
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Live Monitoring", href: "/monitoring", icon: Monitor },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Knowledge Base", href: "/knowledge-base", icon: BookOpen },
  { name: "Bot Config", href: "/bot-config", icon: Bot },
  { name: "Flagged Content", href: "/flagged-content", icon: Flag },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.name} href={item.href}>
              <a
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                  isActive
                    ? "bg-primary-blue/10 text-primary-blue"
                    : "text-text-secondary hover:bg-gray-100"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className={cn("font-medium", isActive && "text-primary-blue")}>
                  {item.name}
                </span>
              </a>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="bg-success-green/10 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-success-green rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-success-green">Bot Status: Active</span>
          </div>
          <p className="text-xs text-text-secondary">Last response: 2 min ago</p>
        </div>
      </div>
    </aside>
  );
}

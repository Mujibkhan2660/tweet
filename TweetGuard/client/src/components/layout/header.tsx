import { Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center">
              <Shield className="text-white h-4 w-4" />
            </div>
            <h1 className="text-xl font-medium text-text-primary">SafeTweet</h1>
          </div>
          <Badge variant="secondary" className="text-xs">
            v2.1.0
          </Badge>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 bg-error-red text-white text-xs flex items-center justify-center">
              3
            </Badge>
          </Button>
          
          <div className="flex items-center space-x-2 text-sm">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gray-300 text-gray-600">SC</AvatarFallback>
            </Avatar>
            <span className="text-text-primary">Sarah Chen</span>
          </div>
        </div>
      </div>
    </header>
  );
}

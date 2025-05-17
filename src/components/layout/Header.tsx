
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  Bell, 
  Search, 
  Menu 
} from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  openMobileSidebar: () => void;
}

export function Header({ openMobileSidebar }: HeaderProps) {
  const isMobile = useIsMobile();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="h-16 bg-background border-b border-border flex items-center px-4 sticky top-0 z-30 w-full">
      <div className="flex items-center gap-4 w-full">
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={openMobileSidebar}>
            <Menu className="h-5 w-5" />
          </Button>
        )}

        <div className="hidden sm:flex relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-4 py-2 w-full rounded-md bg-secondary/50 focus:bg-background border border-border focus:border-input focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <span className="text-sm font-medium">RA</span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium">Admin</p>
              <p className="text-xs text-muted-foreground">Rowda Abdinur</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

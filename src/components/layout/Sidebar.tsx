
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  Droplet,
  Users,
  Store,
  FileBarChart,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isMobileSidebarOpen: boolean;
  closeMobileSidebar: () => void;
}

export function Sidebar({ isMobileSidebarOpen, closeMobileSidebar }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Products", icon: Package, path: "/products" },
    { name: "Milk Collection", icon: Droplet, path: "/milk-collection" },
    { name: "Customers", icon: Users, path: "/customers" },
    { name: "Retailers", icon: Store, path: "/retailers" },
    { name: "Reports", icon: FileBarChart, path: "/reports" },
  ];

  return (
    <aside
      className={cn(
        "bg-sidebar h-screen fixed left-0 top-0 z-40 transition-all duration-300 ease-in-out flex flex-col overflow-hidden",
        isCollapsed ? "w-[70px]" : "w-[250px]",
        isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}
    >
      <div className="p-4 flex items-center justify-between border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-sidebar-primary flex items-center justify-center text-primary-foreground font-bold">
            DP
          </div>
          {!isCollapsed && <span className="text-sidebar-foreground text-xl font-semibold">DairyPro</span>}
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-sidebar-foreground hidden md:flex" 
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? "→" : "←"}
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-sidebar-foreground md:hidden" 
          onClick={closeMobileSidebar}
        >
          ✕
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        <nav className="px-2 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md transition-all",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50",
                  isCollapsed && "justify-center"
                )
              }
              onClick={closeMobileSidebar}
            >
              <item.icon size={20} />
              {!isCollapsed && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <NavLink
          to="/logout"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground hover:bg-sidebar-accent/50 transition-all"
          onClick={closeMobileSidebar}
        >
          <LogOut size={20} />
          {!isCollapsed && <span>Logout</span>}
        </NavLink>
      </div>
    </aside>
  );
}

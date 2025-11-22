import { useAuth } from "@/contexts/AuthContext";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar";
import { Home, Search, MessageCircle, Heart, PlusSquare, User, Moon, Sun } from "lucide-react";
import { Link, useLocation, useRoute } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { CreatePostModal } from "@/components/modals/CreatePostModal";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      a: any;
    }
  }
}

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [location, setLocation] = useLocation();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: "Home", path: "/", testId: "nav-home" },
    { icon: Search, label: "Explore", path: "/explore", testId: "nav-explore" },
    { icon: MessageCircle, label: "Messages", path: "/chat", testId: "nav-messages" },
    { icon: Heart, label: "Notifications", path: "/notifications", testId: "nav-notifications" },
    { icon: User, label: "Profile", path: `/profile/${user?._id}`, testId: "nav-profile" },
  ];

  const navigate = (path: string) => {
    setLocation(path);
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <Sidebar className="hidden md:flex">
          <SidebarContent>
            <SidebarGroup>
              <div className="px-4 py-6">
                <h1 className="text-2xl font-heading font-bold">ShreyVerse</h1>
              </div>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.path}>
                      <Link href={item.path}>
                        <a>
                          <SidebarMenuButton
                            isActive={location === item.path}
                            data-testid={item.testId}
                            className="flex items-center gap-3"
                          >
                            <item.icon className="h-5 w-5" />
                            <span>{item.label}</span>
                          </SidebarMenuButton>
                        </a>
                      </Link>
                    </SidebarMenuItem>
                  ))}
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setIsCreatePostOpen(true)} data-testid="nav-create">
                      <PlusSquare className="h-5 w-5" />
                      <span>Create</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
              <div className="mt-auto p-4 space-y-2">
                <Button
                  variant="ghost"
                  onClick={toggleTheme}
                  className="w-full justify-start"
                  data-testid="button-theme-toggle"
                >
                  {theme === "dark" ? <Sun className="h-5 w-5 mr-3" /> : <Moon className="h-5 w-5 mr-3" />}
                  <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
                </Button>
                <Button
                  variant="ghost"
                  onClick={logout}
                  className="w-full justify-start"
                  data-testid="button-logout"
                >
                  <User className="h-5 w-5 mr-3" />
                  <span>Logout</span>
                </Button>
              </div>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 overflow-auto">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
          <div className="flex justify-around items-center h-16 px-2">
            {[menuItems[0], menuItems[1], menuItems[2], menuItems[3], menuItems[4]].map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  className={`flex flex-col items-center justify-center px-3 ${
                    location === item.path ? "text-primary" : "text-muted-foreground"
                  }`}
                  data-testid={`mobile-${item.testId}`}
                >
                  <item.icon className="h-6 w-6" />
                </a>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <CreatePostModal
        open={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
    </SidebarProvider>
  );
}

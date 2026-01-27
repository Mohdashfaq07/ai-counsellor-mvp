import { Link, useLocation } from "wouter";
import { useAppStore, Stage } from "@/lib/store";
import { 
  CheckCircle, 
  Circle, 
  LayoutDashboard, 
  MessageSquare, 
  School, 
  FileText, 
  LogOut,
  User,
  Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { cn } from "@/lib/utils";

const STAGES: { id: Stage; label: string; icon: any }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "chat", label: "AI Counsellor", icon: MessageSquare },
  { id: "universities", label: "University Selection", icon: School },
  { id: "application", label: "Application Guide", icon: FileText },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { currentStage, stagesUnlocked, logout, user } = useAppStore();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isPublicRoute = location === "/" || location === "/auth";

  if (isPublicRoute) {
    return <main className="min-h-screen bg-background text-foreground">{children}</main>;
  }

  const NavContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground p-4 border-r border-sidebar-border">
      <div className="mb-8 px-2 flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
          <span className="font-serif font-bold text-primary-foreground text-xl">A</span>
        </div>
        <span className="font-serif font-bold text-lg tracking-tight">AI Counsellor</span>
      </div>

      <div className="space-y-1 flex-1">
        <div className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-2 px-2">
          Your Journey
        </div>
        {STAGES.map((stage) => {
          const isUnlocked = stagesUnlocked.includes(stage.id);
          const isActive = location === `/${stage.id}`;
          const Icon = stage.icon;

          return (
            <Link key={stage.id} href={isUnlocked ? `/${stage.id}` : "#"}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 group relative",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md" 
                    : isUnlocked 
                      ? "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer text-sidebar-foreground/80" 
                      : "opacity-40 cursor-not-allowed grayscale"
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{stage.label}</span>
                {isUnlocked && !isActive && (
                  <CheckCircle className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-50 transition-opacity" />
                )}
                {!isUnlocked && (
                  <Circle className="w-3 h-3 ml-auto opacity-30" />
                )}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto border-t border-sidebar-border pt-4">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center text-sidebar-accent-foreground font-bold text-xs">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">{user?.email}</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-sidebar-border bg-transparent"
          onClick={() => logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 fixed inset-y-0 z-50">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-sidebar border-b border-sidebar-border z-50 flex items-center px-4 justify-between">
        <span className="font-serif font-bold text-sidebar-foreground">AI Counsellor</span>
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-sidebar-foreground">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 bg-sidebar border-r-sidebar-border w-64">
             <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-12 mt-16 md:mt-0 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

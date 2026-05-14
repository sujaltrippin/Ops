import { Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const routeNames: Record<string, string> = {
  '/': 'My Dashboard',
  '/delights': 'Guest Delights',
  '/huddles': 'Butler Huddles',
  '/training': 'Training & Quiz',
  '/roster': 'Roster Management',
  '/vault': 'Credentials Vault',
  '/tasks': 'Daily Tasks',
  '/properties': 'Properties',
};

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const location = useLocation();
  const currentPathName = routeNames[location.pathname] || 'Dashboard';

  return (
    <header className="h-20 flex items-center justify-between px-4 lg:px-8 shrink-0 z-10 bg-background/50 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <span className="font-bold text-2xl text-foreground tracking-tight">{currentPathName}</span>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 border border-border rounded-full text-[10px] uppercase font-semibold bg-card tracking-widest text-muted-foreground drop-shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mt-[1px]"></span>
          <span>System Online</span>
        </div>
      </div>
    </header>
  );
}

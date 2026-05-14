import { NavLink } from 'react-router-dom';
import { 
  Building, 
  CalendarDays, 
  CheckSquare, 
  GraduationCap, 
  Key, 
  LayoutDashboard, 
  MessageSquareHeart,
  Users,
  LogOut,
  X,
  Hexagon,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { text: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { text: 'Guest Delights', icon: MessageSquareHeart, path: '/delights' },
  { text: 'Butler Huddles', icon: Users, path: '/huddles' },
  { text: 'Training & Quiz', icon: GraduationCap, path: '/training' },
  { text: 'Roster', icon: CalendarDays, path: '/roster' },
  { text: 'Credentials', icon: Key, path: '/vault' },
  { text: 'Daily Tasks', icon: CheckSquare, path: '/tasks' },
  { text: 'Properties', icon: Building, path: '/properties' }
];

export function Sidebar({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const { user, logout } = useAuthStore();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border drop-shadow-sm transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static flex flex-col font-sans",
        open ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo */}
        <div className="p-6 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-primary flex items-center justify-center relative">
              <Hexagon className="h-8 w-8 fill-primary/10 text-primary stroke-[1.5]" />
              <div className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-primary" />
            </div>
            <div className="text-xl font-bold tracking-tight text-foreground">StayVista</div>
          </div>
          <button className="lg:hidden mt-1" onClick={() => setOpen(false)}>
            <X className="h-5 w-5 opacity-70" />
          </button>
        </div>

        {/* Search */}
        <div className="px-5 pb-4 pt-2">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-background border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 mt-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-[14px]",
                isActive 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
              onClick={() => setOpen(false)}
            >
              <item.icon className={cn("h-[18px] w-[18px] shrink-0 transition-colors", 
                // Inactive icon color slightly darker than text
                "group-hover:text-foreground"
              )} />
              <span>{item.text}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-5 mt-auto bg-card border-t border-border flex justify-between items-center group cursor-pointer hover:bg-muted/30 transition-colors" onClick={logout}>
          <div className="flex items-center gap-3">
            <img src={user?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'User')}`} alt={user?.full_name} className="w-10 h-10 rounded-full" />
            <div>
              <div className="text-sm font-semibold text-foreground">{user?.full_name}</div>
              <div className="text-xs text-muted-foreground capitalize">{user?.role}</div>
            </div>
          </div>
          <LogOut className="h-[18px] w-[18px] text-muted-foreground group-hover:text-destructive transition-colors shrink-0" />
        </div>
      </aside>
    </>
  );
}

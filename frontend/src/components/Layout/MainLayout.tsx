import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  CreditCard,
  Settings,
  Bell,
  History,
  HelpCircle,
  PlusCircle,
  Lightbulb,
  LogOut,
  ChevronRight,
  User,
  Sparkles
} from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Requests', path: '/requests', icon: FileText },
  { name: 'Vendors', path: '/vendors', icon: Users },
  { name: 'Purchase Orders', path: '/purchase-orders', icon: CreditCard },
  { name: 'AI Insights', path: '/ai-insights', icon: Lightbulb },
  { name: 'Settings', path: '/settings', icon: Settings },
];

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen bg-brand-bg text-brand-text-primary overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar flex flex-col border-r border-brand-border shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center text-black font-bold">
              SL
            </div>
            <span className="font-bold tracking-widest text-lg uppercase">Sovereign Ledger</span>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm",
                    isActive
                      ? "bg-brand-accent/10 text-brand-accent border-l-4 border-brand-accent"
                      : "text-brand-text-secondary hover:bg-white/5 hover:text-white"
                  )
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium tracking-wide uppercase text-[11px]">{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-4">
          <button 
            onClick={() => navigate('/ai-insights')}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-sm font-medium hover:bg-brand-accent/20 transition-all group"
          >
            <Sparkles className="w-5 h-5" />
            <span className="uppercase text-[11px] font-bold tracking-widest">Neural Insights</span>
            <div className="ml-auto w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
          </button>

          <div className="pt-4 border-t border-brand-border space-y-1">
            <button onClick={() => alert('Support Portal is not currently available in this environment.')} className="flex items-center gap-3 px-4 py-3 w-full text-brand-text-secondary hover:text-white transition-colors text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>Support</span>
            </button>
            <button onClick={() => window.location.href='/login'} className="flex items-center gap-3 px-4 py-3 w-full text-brand-text-secondary hover:text-white transition-colors text-xs uppercase tracking-wider">
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-20 border-b border-brand-border flex items-center justify-between px-8 bg-brand-bg/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-8">
            <div className="flex gap-6 text-[11px] font-bold uppercase tracking-widest text-brand-text-secondary">
              <span 
                className={cn("cursor-pointer pb-1 transition-all", location.pathname === '/analytics' ? "text-white border-b border-brand-accent px-1" : "hover:text-white")} 
                onClick={() => navigate('/analytics')}
              >
                Analytics
              </span>
              <span className={cn("cursor-pointer pb-1 transition-all", (location.pathname === '/' || location.pathname === '/dashboard') ? "text-white border-b border-brand-accent px-1" : "hover:text-white")}>
                Contracts
              </span>
              <span 
                className={cn("cursor-pointer pb-1 transition-all", location.pathname === '/global-sourcing' ? "text-white border-b border-brand-accent px-1" : "hover:text-white")} 
                onClick={() => navigate('/global-sourcing')}
              >
                Global Sourcing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-brand-text-secondary">
              <Bell className="w-5 h-5 hover:text-white cursor-pointer" onClick={() => alert('Alert: You have 3 new requisition updates.')} />
              <History className="w-5 h-5 hover:text-white cursor-pointer" onClick={() => alert('Loading Request History...')} />
              <HelpCircle className="w-5 h-5 hover:text-white cursor-pointer" onClick={() => alert('Opening Help Center...')} />
            </div>

            <button
               onClick={() => navigate('/requests/new')}
               className="bg-brand-accent text-black px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-brand-accent/90 transition-all shadow-lg hover:shadow-brand-accent/20"
            >
              New Requisition
            </button>

            <div onClick={() => alert('Opening User Settings...')} className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center bg-brand-card hover:border-brand-accent cursor-pointer transition-colors">
              <User className="w-5 h-5 text-brand-accent" />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto bg-[radial-gradient(circle_at_top_right,rgba(251,176,59,0.05),transparent_40%)]">
          <div className="max-w-7xl mx-auto p-8">
            {children}
          </div>
        </div>

        {/* Footer info bar */}
        <footer className="h-10 border-t border-brand-border flex items-center justify-between px-8 text-[9px] uppercase tracking-widest text-brand-text-secondary/50">
          <span>Confidential Ledger Record #882-VX</span>
          <div className="flex gap-6">
            <span>Encryption: AES-256</span>
            <span>Stamp: 2024.09.24.14:02.UTC</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default MainLayout;

import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, UserPlus, CheckSquare, Briefcase, 
  MessageSquare, Calendar as CalendarIcon, CreditCard, Menu, Bell, User, Search,
  PhoneCall, TrendingUp, Rocket, FolderOpen, PieChart, HeartHandshake, Settings, LogOut
} from 'lucide-react';
import { cn } from './lib/utils';
import { useAuth } from './contexts/AuthContext';
import LoginView from './views/LoginView';
import AccessDeniedView from './views/AccessDeniedView';
import SettingsView from './views/SettingsView';
import { ROLE_ACCESS, ViewType as AuthViewType } from './types/auth';

// Import Views
import DashboardView from './views/DashboardView';
import CRMView from './views/CRMView';
import TasksView from './views/TasksView';
import ClientsView from './views/ClientsView';
import ProjectsView from './views/ProjectsView';
import ChatView from './views/ChatView';
import CalendarView from './views/CalendarView';
import PaymentsView from './views/PaymentsView';
import ReportsView from './views/ReportsView';
import ClientPortalView from './views/ClientPortalView';
import TeamView from './views/TeamView';

import ConsultationsView from './views/ConsultationsView';
import SalesView from './views/SalesView';
import OnboardingView from './views/OnboardingView';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: UserPlus },
  { id: 'consultations', label: 'Consultations', icon: PhoneCall },
  { id: 'sales', label: 'Sales', icon: TrendingUp },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'onboarding', label: 'Onboarding', icon: Rocket },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'files', label: 'Files', icon: FolderOpen },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'reports', label: 'Reports', icon: PieChart },
  { id: 'hr', label: 'HR', icon: HeartHandshake },
  { id: 'client-portal', label: 'Client Portal', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const;

const PlaceholderView = ({ title }: { title: string }) => (
  <div className="flex bg-white/50 backdrop-blur-md rounded-[2rem] border border-white items-center justify-center h-full shadow-sm">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-slate-500 font-medium tracking-tight">This module is being updated.</p>
    </div>
  </div>
);

export default function App() {
  const { user, isAuthenticated, logout } = useAuth();
  const [activeView, setActiveView] = useState<AuthViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  React.useEffect(() => {
    if (user) {
      const allowed = ROLE_ACCESS[user.role] || [];
      if (user.role === 'CLIENT') {
        setActiveView('client-portal');
      } else {
        setActiveView(allowed.includes('dashboard') ? 'dashboard' : (allowed[0] || 'dashboard'));
      }
    }
  }, [user]);

  if (!isAuthenticated || !user) {
    return <LoginView />;
  }

  const allowedViews = ROLE_ACCESS[user.role] || [];

  const renderView = () => {
    if (!allowedViews.includes(activeView)) {
      return <AccessDeniedView onBackToDashboard={() => setActiveView(user.role === 'CLIENT' ? 'client-portal' : 'dashboard')} />;
    }

    switch (activeView) {
      case 'dashboard': return <DashboardView onNavigate={(view) => setActiveView(view as AuthViewType)} />;
      case 'leads': return <CRMView />;
      case 'consultations': return <ConsultationsView />;
      case 'sales': return <SalesView />;
      case 'clients': return <ClientsView />;
      case 'onboarding': return <OnboardingView />;
      case 'projects': return <ProjectsView />;
      case 'tasks': return <TasksView />;
      case 'calendar': return <CalendarView />;
      case 'chat': return <ChatView />;
      case 'files': return <PlaceholderView title="Files" />;
      case 'payments': return <PaymentsView />;
      case 'reports': return <ReportsView />;
      case 'hr': return <TeamView />;
      case 'client-portal': return <ClientPortalView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView onNavigate={(view) => setActiveView(view as AuthViewType)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8EA7FF] via-[#7BE7F2] to-[#FFD8B5] p-0 sm:p-4 lg:p-8 text-slate-800 flex items-center justify-center font-sans select-none overflow-hidden">
      
      {/* App Shell Container */}
      <div className="w-full h-full sm:w-[96vw] sm:h-[96vh] lg:w-[94vw] xl:w-[88vw] 2xl:max-w-[1400px] lg:h-[90vh] lg:min-h-[760px] flex overflow-hidden sm:rounded-[32px] bg-white/30 backdrop-blur-2xl shadow-[0_20px_80px_-20px_rgba(142,167,255,0.6)] sm:border border-white/70 relative">

        {/* Mobile sidebar backdrop (For "More" menu) */}
        {sidebarOpen && (
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside 
          className={cn(
            "fixed md:relative inset-y-0 left-0 bg-gradient-to-b py-8 from-[#4A72FF] via-[#A555EC] to-[#FF5C8A] flex flex-col z-50 transition-all duration-300 ease-in-out sm:rounded-l-[32px] rounded-r-[24px] md:rounded-r-none",
            "w-[260px] md:w-[80px] lg:w-[260px]", // Compact on md, full on lg
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0" // Hide on mobile unless open
          )}
        >
          <div className="absolute inset-0 bg-white/5 mix-blend-overlay pointer-events-none rounded-inherit"></div>

          <div className="px-8 md:px-0 lg:px-8 pb-10 flex shrink-0 items-center justify-center lg:justify-start gap-3 relative z-10">
            <Rocket className="w-8 h-8 text-white md:block lg:hidden" />
            <h1 className="text-xl font-bold text-white tracking-tight md:hidden lg:block">
              LaunchVeda OS
            </h1>
          </div>

          <nav className="flex-1 overflow-y-auto hidden-scrollbar relative z-10 px-4 md:px-2 lg:px-4">
            <ul className="space-y-1.5 border-t border-white/10 pt-4 px-2 md:px-0 lg:px-2 flex flex-col items-center lg:items-stretch">
              {NAV_ITEMS.map((item) => {
                if (!allowedViews.includes(item.id as AuthViewType)) return null;
                const active = activeView === item.id;
                return (
                  <li key={item.id} className="w-full">
                    <button
                      onClick={() => {
                        setActiveView(item.id as AuthViewType);
                        setSidebarOpen(false);
                      }}
                      title={item.label}
                      className={cn(
                        "w-full flex items-center md:justify-center lg:justify-start space-x-3 px-4 md:px-0 lg:px-4 py-3 rounded-2xl text-[13.5px] font-medium transition-all duration-200",
                        active 
                          ? "bg-white text-[#913BFF] shadow-sm transform scale-[1.02]" 
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <item.icon className="w-[18px] h-[18px] shrink-0" strokeWidth={active ? 2.5 : 2} />
                      <span className="md:hidden lg:block whitespace-nowrap">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto px-6 md:px-2 lg:px-6 relative z-10 pt-6">
            <div className="p-5 md:p-2 lg:p-5 bg-white/10 backdrop-blur-md rounded-[20px] md:rounded-xl lg:rounded-[20px] border border-white/30 text-center relative overflow-hidden shadow-sm hover:bg-white/20 transition-colors">
              <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity"></div>
              <p className="text-[13px] font-bold text-white mb-1 md:hidden lg:block">Site update</p>
              <p className="text-[11px] text-white/80 mb-4 px-2 leading-tight md:hidden lg:block">Update the web app to access new features</p>
              <button className="w-full bg-white text-[#913BFF] font-semibold text-[13px] md:text-[0px] lg:text-[13px] md:h-8 lg:h-auto py-2.5 md:py-0 lg:py-2.5 rounded-xl shadow-sm hover:scale-[1.02] transition-transform flex items-center justify-center">
                 <Settings className="w-4 h-4 md:block lg:hidden" />
                 <span className="md:hidden lg:block">Update</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#F8F9FD]/95 sm:rounded-[28px] relative z-10 m-0 sm:m-[8px] sm:ml-0 shadow-[-10px_0_30px_-10px_rgba(0,0,0,0.1)] border-l sm:border border-white/80 backdrop-blur-xl h-full lg:h-auto overflow-hidden">
          
          {/* Header */}
          <header className="min-h-[64px] sm:min-h-[72px] lg:h-[88px] flex items-center justify-between px-4 sm:px-5 lg:px-10 flex-shrink-0 lg:mt-2 bg-white/80 sm:bg-white/50 md:bg-transparent backdrop-blur-xl sm:backdrop-blur-md border-b sm:border-none border-slate-200/50 z-20 sticky top-0 md:relative">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="md:hidden text-slate-500 hover:text-slate-800 bg-white/80 backdrop-blur-sm shadow-sm p-1.5 sm:p-2 rounded-xl mr-1 border border-white/50"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 truncate">
                <h2 className="text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] font-bold text-slate-800 tracking-tight truncate">
                  Welcome back!
                </h2>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 sm:space-x-4 ml-auto shrink-0">
              <button className="hidden sm:flex items-center gap-2 bg-white border border-slate-100 shadow-sm px-4 py-2.5 rounded-full text-[13px] font-semibold hover:shadow-md transition-shadow text-slate-700">
                <span>+</span> New task
              </button>
              
              <button className="hidden sm:flex w-10 h-10 bg-white border border-slate-100 shadow-sm rounded-full items-center justify-center text-slate-400 hover:text-slate-700 transition-colors">
                <Search className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-[2.5px] border-white shadow-sm overflow-hidden bg-slate-200 shrink-0">
                  <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div className="hidden lg:block text-left mr-2">
                  <p className="text-[13px] font-bold text-slate-800 leading-tight">{user.name}</p>
                  <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">{user.role.replace('_', ' ')}</p>
                </div>
                <button title="Log out" onClick={logout} className="w-8 h-8 sm:w-10 sm:h-10 bg-white border border-slate-100 shadow-sm rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shrink-0">
                  <LogOut className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </header>

          <div className="px-5 lg:px-10 pb-4 hidden sm:flex justify-between items-center">
            <p className="text-[13px] text-slate-500 font-medium">You have <span className="text-slate-800 font-semibold">12 tasks today</span> and <span className="text-slate-800 font-semibold">48 active project activities</span> this week.</p>
            <p className="text-[11px] text-[#913BFF] font-semibold uppercase tracking-wider bg-[#913BFF]/10 px-2 py-0.5 rounded-md">{user.role.replace('_', ' ')} DASHBOARD</p>
          </div>

          {/* View Content */}
          <div className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-10 lg:pt-4 hidden-scrollbar relative pb-24 md:pb-10 flex flex-col">
            <div className="max-w-[1400px] w-full mx-auto flex-1 flex flex-col">
              {renderView()}
            </div>
          </div>
        </main>
        
        {/* Mobile Bottom Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-200/50 pb-safe z-30">
          <div className="flex items-center justify-around p-2">
            {[
              { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
              { id: 'client-portal', label: 'Portal', icon: User },
              { id: 'projects', label: 'Projects', icon: Briefcase },
              { id: 'chat', label: 'Chat', icon: MessageSquare },
              { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
            ].map(item => {
              if (!allowedViews.includes(item.id as AuthViewType)) return null;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as AuthViewType)}
                  className={cn(
                    "flex flex-col items-center justify-center w-16 px-1 py-1.5 rounded-2xl transition-colors",
                    active ? "text-[#913BFF]" : "text-slate-500 hover:bg-slate-50"
                  )}
                >
                  <item.icon className="w-5 h-5 mb-1" strokeWidth={active ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              )
            })}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={cn(
                "flex flex-col items-center justify-center w-16 px-1 py-1.5 rounded-2xl transition-colors",
                sidebarOpen ? "text-[#913BFF]" : "text-slate-500 hover:bg-slate-50"
              )}
            >
              <Menu className="w-5 h-5 mb-1" strokeWidth={2} />
              <span className="text-[10px] font-medium">Menu</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

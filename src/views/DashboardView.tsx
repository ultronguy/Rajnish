import React from 'react';
import { Plus, ArrowRight, ArrowLeft, Users, PhoneCall, TrendingUp, DollarSign, Calendar, CheckSquare, FileText, UploadCloud, Monitor, Briefcase, Clock, Activity, Target, PieChart, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../contexts/AuthContext';

const StatCard = ({ title, value, icon: Icon, color, bg }: any) => (
  <div className={`p-6 rounded-[2rem] border border-white shadow-sm flex items-center gap-4 ${bg}`}>
    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md ${color}`}>
      <Icon className="w-7 h-7" />
    </div>
    <div>
      <p className="text-slate-500 font-medium text-sm">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{value}</h3>
    </div>
  </div>
);

export default function DashboardView({ onNavigate }: { onNavigate: (view: string) => void }) {
  const { user } = useAuth();
  const [tasks] = useLocalStorage<any[]>('veda-tasks', []);

  if (!user) return null;

  const roleGroup = () => {
    switch (user.role) {
      case 'SUPER_ADMIN':
      case 'CEO': return 'admin';
      case 'SALES_HEAD':
      case 'SALES_EXECUTIVE': return 'sales';
      case 'PERFORMANCE_MARKETER': return 'marketing';
      case 'PROJECT_MANAGER':
      case 'CLIENT_COORDINATOR': return 'pm';
      case 'CREATIVE_HEAD':
      case 'GRAPHIC_DESIGNER':
      case 'VIDEO_EDITOR':
      case 'SOCIAL_MEDIA_MANAGER': return 'creative';
      case 'IT_HEAD':
      case 'DEVELOPER': return 'it';
      case 'ACCOUNTANT': return 'finance';
      case 'CLIENT': return 'client';
      default: return 'admin';
    }
  };

  const group = roleGroup();

  return (
    <div className="space-y-6 lg:space-y-8 pb-8">
      {/* Dynamic Header */}
      <div>
        <h2 className="text-[20px] font-bold text-slate-800 tracking-tight px-1 mb-4">
          {group === 'admin' && 'Executive Overview'}
          {group === 'sales' && 'Sales Performance'}
          {group === 'creative' && 'Creative Workspace'}
          {group === 'it' && 'Development Sprint'}
          {group === 'finance' && 'Financial Summary'}
          {group === 'client' && 'Project Launchpad'}
          {group === 'pm' && 'Operations Command'}
          {group === 'marketing' && 'Marketing Analytics'}
        </h2>
      </div>

      {group === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-8">
          <StatCard title="Total Leads" value="1,248" icon={Users} color="bg-[#913BFF]" bg="bg-white/60" />
          <StatCard title="Consultations" value="156" icon={PhoneCall} color="bg-[#FF5C8A]" bg="bg-white/60" />
          <StatCard title="Active Clients" value="48" icon={Target} color="bg-[#7B8BFF]" bg="bg-white/60" />
          <StatCard title="Total Revenue" value="$450K" icon={DollarSign} color="bg-[#A555EC]" bg="bg-white/60" />
          <StatCard title="Pending Payments" value="$32K" icon={Activity} color="bg-rose-400" bg="bg-white/60" />
          <StatCard title="Team Workload" value="84%" icon={PieChart} color="bg-blue-400" bg="bg-white/60" />
          <StatCard title="Overdue Tasks" value="12" icon={ShieldAlert} color="bg-orange-400" bg="bg-white/60" />
          <StatCard title="Department Perf" value="92%" icon={TrendingUp} color="bg-emerald-400" bg="bg-white/60" />
        </div>
      )}

      {group === 'sales' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6">
          <StatCard title="Assigned Leads" value="42" icon={Users} color="bg-[#FF5C8A]" bg="bg-white/60" />
          <StatCard title="Follow-ups Today" value="15" icon={PhoneCall} color="bg-[#913BFF]" bg="bg-white/60" />
          <StatCard title="Consultations Booked" value="8" icon={Calendar} color="bg-[#7B8BFF]" bg="bg-white/60" />
          <StatCard title="Details Pipeline" value="$125K" icon={TrendingUp} color="bg-emerald-400" bg="bg-white/60" />
        </div>
      )}

      {group === 'creative' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-6">
          <StatCard title="Assigned Tasks" value="18" icon={CheckSquare} color="bg-[#A555EC]" bg="bg-white/60" />
          <StatCard title="In Review" value="5" icon={Clock} color="bg-orange-400" bg="bg-white/60" />
          <StatCard title="Approved Designs" value="42" icon={Monitor} color="bg-emerald-400" bg="bg-white/60" />
        </div>
      )}

      {group === 'it' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6">
          <StatCard title="Website Tasks" value="12" icon={Monitor} color="bg-blue-500" bg="bg-white/60" />
          <StatCard title="SEO/AEO" value="8" icon={TrendingUp} color="bg-emerald-500" bg="bg-white/60" />
          <StatCard title="Backend Tasks" value="5" icon={Target} color="bg-purple-500" bg="bg-white/60" />
          <StatCard title="Testing" value="3" icon={ShieldAlert} color="bg-orange-500" bg="bg-white/60" />
        </div>
      )}

      {group === 'finance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6">
          <StatCard title="Pending Payments" value="$45,200" icon={Activity} color="bg-rose-500" bg="bg-white/60" />
          <StatCard title="Paid Invoices" value="128" icon={FileText} color="bg-emerald-500" bg="bg-white/60" />
          <StatCard title="Overdue" value="3" icon={ShieldAlert} color="bg-orange-500" bg="bg-white/60" />
          <StatCard title="Revenue Summary" value="$1.2M" icon={DollarSign} color="bg-[#913BFF]" bg="bg-white/60" />
        </div>
      )}

      {group === 'client' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-6">
          <StatCard title="Project Progress" value="65%" icon={CheckSquare} color="bg-[#7B8BFF]" bg="bg-white/60" />
          <StatCard title="Pending Approvals" value="2" icon={Clock} color="bg-orange-400" bg="bg-white/60" />
          <StatCard title="Next Milestone" value="In 4 Days" icon={Calendar} color="bg-[#913BFF]" bg="bg-white/60" />
        </div>
      )}

      {group === 'pm' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6">
          <StatCard title="Active Projects" value="18" icon={Briefcase} color="bg-[#7B8BFF]" bg="bg-white/60" />
          <StatCard title="Client Approvals" value="8" icon={Clock} color="bg-orange-400" bg="bg-white/60" />
          <StatCard title="Overdue Tasks" value="12" icon={ShieldAlert} color="bg-rose-400" bg="bg-white/60" />
          <StatCard title="Milestone Met" value="94%" icon={Target} color="bg-emerald-400" bg="bg-white/60" />
        </div>
      )}

      {group === 'marketing' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 xl:gap-6">
           <StatCard title="Meta Leads Generated" value="3,450" icon={Users} color="bg-[#FF5C8A]" bg="bg-white/60" />
           <StatCard title="Ad Spend" value="$12,000" icon={DollarSign} color="bg-[#913BFF]" bg="bg-white/60" />
           <StatCard title="CPL" value="$3.47" icon={TrendingUp} color="bg-[#7B8BFF]" bg="bg-white/60" />
        </div>
      )}

      {/* Shared Fallback Visual Layout for existing blocks below if not client */}
      {group !== 'client' && (
        <>
          <section className="mt-8">
            <h3 className="text-[15px] font-bold text-slate-800 mb-4 px-1">Active Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
              {/* Card 1 */}
              <div className="bg-gradient-to-br from-[#FF5C8A] to-[#FF8AA8] rounded-[2rem] p-6 text-white shadow-[0_10px_30px_-10px_rgba(255,92,138,0.5)] transform hover:scale-[1.02] transition-transform cursor-pointer" onClick={() => onNavigate('projects')}>
                <h4 className="text-[18px] font-bold mb-1 tracking-tight">La’ora Skincare Launch</h4>
                <p className="text-[13px] text-white/80 font-medium mb-6">12 members - 4 new tasks</p>
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-3">
                    <img src="https://i.pravatar.cc/150?u=12" className="w-10 h-10 rounded-full border-2 border-[#FF5C8A]" alt="" />
                    <img src="https://i.pravatar.cc/150?u=13" className="w-10 h-10 rounded-full border-2 border-[#FF5C8A]" alt="" />
                    <img src="https://i.pravatar.cc/150?u=14" className="w-10 h-10 rounded-full border-2 border-[#FF5C8A]" alt="" />
                    <div className="w-10 h-10 rounded-full border-2 border-[#FF5C8A] bg-white/20 flex items-center justify-center text-[11px] font-bold">+9</div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-white text-[#FF5C8A] flex items-center justify-center hover:bg-white/90 transition-colors shadow-sm">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-gradient-to-tr from-[#9833FF] to-[#D580FF] rounded-[2rem] p-6 text-white shadow-[0_10px_30px_-10px_rgba(152,51,255,0.5)] transform hover:scale-[1.02] transition-transform cursor-pointer" onClick={() => onNavigate('projects')}>
                <h4 className="text-[18px] font-bold mb-1 tracking-tight">Aromus Perfume Brand</h4>
                <p className="text-[13px] text-white/80 font-medium mb-6">18 members - 7 new tasks</p>
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-3">
                    <img src="https://i.pravatar.cc/150?u=15" className="w-10 h-10 rounded-full border-2 border-[#A555EC]" alt="" />
                    <img src="https://i.pravatar.cc/150?u=16" className="w-10 h-10 rounded-full border-2 border-[#A555EC]" alt="" />
                    <img src="https://i.pravatar.cc/150?u=17" className="w-10 h-10 rounded-full border-2 border-[#A555EC]" alt="" />
                    <div className="w-10 h-10 rounded-full border-2 border-[#A555EC] bg-white/20 flex items-center justify-center text-[11px] font-bold">+15</div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-white text-[#A555EC] flex items-center justify-center hover:bg-white/90 transition-colors shadow-sm">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-gradient-to-br from-[#7B8BFF] to-[#A3B8FF] rounded-[2rem] p-6 text-white shadow-[0_10px_30px_-10px_rgba(123,139,255,0.5)] transform hover:scale-[1.02] transition-transform cursor-pointer" onClick={() => onNavigate('projects')}>
                <h4 className="text-[18px] font-bold mb-1 tracking-tight">Ayurveda Immunity Shots</h4>
                <p className="text-[13px] text-white/80 font-medium mb-6">8 members - 5 new tasks</p>
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-3">
                    <img src="https://i.pravatar.cc/150?u=18" className="w-10 h-10 rounded-full border-2 border-[#7B8BFF]" alt="" />
                    <img src="https://i.pravatar.cc/150?u=19" className="w-10 h-10 rounded-full border-2 border-[#7B8BFF]" alt="" />
                    <img src="https://i.pravatar.cc/150?u=20" className="w-10 h-10 rounded-full border-2 border-[#7B8BFF]" alt="" />
                    <div className="w-10 h-10 rounded-full border-2 border-[#7B8BFF] bg-white/20 flex items-center justify-center text-[11px] font-bold">+5</div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-white text-[#7B8BFF] flex items-center justify-center hover:bg-white/90 transition-colors shadow-sm">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* For Client view, alternate details below */}
       {group === 'client' && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white/60 border border-white p-6 rounded-[2rem] shadow-sm">
               <h3 className="text-lg font-bold text-slate-800 mb-4">Required Documents</h3>
               <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100">
                     <div className="flex items-center gap-3"><FileText className="w-5 h-5 text-orange-400" /><span className="text-sm font-medium">Brand Guidelines (Pending)</span></div>
                     <button className="text-sm text-[#913BFF] font-semibold flex items-center gap-1"><UploadCloud className="w-4 h-4" /> Upload</button>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100">
                     <div className="flex items-center gap-3"><FileText className="w-5 h-5 text-emerald-400" /><span className="text-sm font-medium decoration-emerald-200">Trademark Copy (Approved)</span></div>
                  </div>
               </div>
            </div>
            <div className="bg-white/60 border border-white p-6 rounded-[2rem] shadow-sm">
               <h3 className="text-lg font-bold text-slate-800 mb-4">Upcoming Meetings</h3>
               <div className="space-y-3">
                  <div className="flex items-center p-3 bg-white rounded-xl border border-slate-100 gap-4">
                     <div className="bg-slate-100 px-3 py-2 rounded-lg text-center">
                        <span className="block text-xs text-slate-400 font-bold uppercase transition-colors tracking-wide">MAY</span>
                        <span className="block text-lg font-bold text-slate-800">14</span>
                     </div>
                     <div>
                       <span className="text-sm font-bold text-slate-800 block">Packaging Review Call</span>
                       <span className="text-xs text-slate-500 font-medium">Google Meet - 2:00 PM EST</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
       )}

    </div>
  );
}

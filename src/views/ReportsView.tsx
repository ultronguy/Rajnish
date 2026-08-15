import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const COLORS = ['#A555EC', '#7B8BFF', '#FF5C8A', '#00D084', '#FFD8B5', '#8EA7FF'];
const PASTEL_COLORS = ['#d8b4e2', '#aebffc', '#fbb9cc', '#a2ebd1', '#fcebd9', '#c4d4fa'];

const LEAD_CONVERSION_DATA = [
  { name: 'Jan', leads: 400, consultations: 240, sales: 80 },
  { name: 'Feb', leads: 300, consultations: 139, sales: 40 },
  { name: 'Mar', leads: 200, consultations: 980, sales: 200 },
  { name: 'Apr', leads: 278, consultations: 390, sales: 100 },
  { name: 'May', leads: 189, consultations: 480, sales: 90 },
  { name: 'Jun', leads: 239, consultations: 380, sales: 120 },
];

const REVENUE_DATA = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
];

const DEPARTMENT_WORKLOAD = [
  { name: 'Design', tasks: 45 },
  { name: 'Dev', tasks: 30 },
  { name: 'Marketing', tasks: 25 },
  { name: 'Sales', tasks: 15 },
  { name: 'Legal', tasks: 10 },
];

const TEAM_PRODUCTIVITY = [
  { name: 'Sarah', completed: 25, overdue: 2 },
  { name: 'Mike', completed: 18, overdue: 5 },
  { name: 'Emma', completed: 30, overdue: 1 },
  { name: 'Rajnish', completed: 15, overdue: 0 },
];

export default function ReportsView() {
  const [payments] = useLocalStorage<any[]>('veda-payments', []);
  const [tasks] = useLocalStorage<any[]>('veda-tasks', []);

  const paymentStatusData = useMemo(() => {
    let paid = 0;
    let pending = 0;
    let overdue = 0;

    payments.forEach(p => {
      const pendingVal = p.pendingAmount || 0;
      const paidVal = p.packageAmount - pendingVal;
      
      if (p.status === 'Paid') {
        paid += p.packageAmount;
      } else if (p.status === 'Overdue') {
        overdue += pendingVal;
        paid += paidVal;
      } else {
        pending += pendingVal;
        paid += paidVal;
      }
    });

    return [
      { name: 'Paid', value: paid || 45000 },
      { name: 'Pending', value: pending || 15000 },
      { name: 'Overdue', value: overdue || 5000 },
    ];
  }, [payments]);

  const projectProgressData = useMemo(() => {
    const projects: Record<string, { total: number, completed: number }> = {};
    
    tasks.forEach(task => {
      const proj = task.project || 'Other';
      if (!projects[proj]) projects[proj] = { total: 0, completed: 0 };
      projects[proj].total++;
      if (task.status === 'Completed') projects[proj].completed++;
    });

    const entries = Object.entries(projects).map(([name, data]) => {
      const compPct = Math.round((data.completed / data.total) * 100);
      return {
        name,
        completed: compPct,
        remaining: 100 - compPct
      };
    });

    if (entries.length === 0) {
      return [
        { name: 'La’ora', completed: 80, remaining: 20 },
        { name: 'Aromus', completed: 100, remaining: 0 },
        { name: 'Ayurveda', completed: 40, remaining: 60 },
        { name: 'TechX', completed: 10, remaining: 90 },
      ];
    }

    return entries.slice(0, 5); // take max 5
  }, [tasks]);

  return (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto hidden-scrollbar pb-6">
      
      <div className="bg-white/60 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm p-4 sm:p-5 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#913BFF]/10 rounded-xl text-[#913BFF]">
            <PieChartIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[20px] font-bold text-slate-800 leading-tight">Analytics & Reports</h2>
            <p className="text-[13px] text-slate-500 font-medium">Business metrics and performance</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Sales Revenue */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm flex flex-col h-[350px]">
          <h3 className="text-[15px] font-bold text-slate-800 mb-6">Sales Revenue</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={PASTEL_COLORS[0]} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={PASTEL_COLORS[0]} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <RechartsTooltip />
                <Area type="monotone" dataKey="revenue" stroke={COLORS[0]} fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Conversion */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm flex flex-col h-[350px]">
          <h3 className="text-[15px] font-bold text-slate-800 mb-6">Lead & Consultation Conversion</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LEAD_CONVERSION_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <RechartsTooltip cursor={{fill: 'transparent'}} />
                <Legend iconType="circle" wrapperStyle={{fontSize: '12px'}} />
                <Bar dataKey="leads" fill={PASTEL_COLORS[1]} radius={[4, 4, 0, 0]} />
                <Bar dataKey="consultations" fill={PASTEL_COLORS[2]} radius={[4, 4, 0, 0]} />
                <Bar dataKey="sales" fill={COLORS[0]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Workload */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm flex flex-col h-[350px]">
          <h3 className="text-[15px] font-bold text-slate-800 mb-6">Department Workload</h3>
          <div className="flex-1 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DEPARTMENT_WORKLOAD}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="tasks"
                  stroke="none"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {DEPARTMENT_WORKLOAD.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PASTEL_COLORS[index % PASTEL_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Pending */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm flex flex-col h-[350px]">
          <h3 className="text-[15px] font-bold text-slate-800 mb-6">Payment Status</h3>
          <div className="flex-1 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  stroke="none"
                  label
                >
                  <Cell fill={PASTEL_COLORS[3]} />
                  <Cell fill={PASTEL_COLORS[1]} />
                  <Cell fill={PASTEL_COLORS[2]} />
                </Pie>
                <RechartsTooltip formatter={(value: any) => `₹${value}`} />
                <Legend iconType="circle" wrapperStyle={{fontSize: '12px'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Productivity */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm flex flex-col h-[350px]">
          <h3 className="text-[15px] font-bold text-slate-800 mb-6">Team Productivity & Overdue</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TEAM_PRODUCTIVITY} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" opacity={0.5} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} width={70} />
                <RechartsTooltip cursor={{fill: 'transparent'}} />
                <Legend iconType="circle" wrapperStyle={{fontSize: '12px'}} />
                <Bar dataKey="completed" stackId="a" fill={PASTEL_COLORS[3]} radius={[0, 0, 0, 0]} />
                <Bar dataKey="overdue" stackId="a" fill={PASTEL_COLORS[2]} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Progress */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm flex flex-col h-[350px]">
          <h3 className="text-[15px] font-bold text-slate-800 mb-6">Project Progress</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectProgressData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                <RechartsTooltip cursor={{fill: 'transparent'}} />
                <Legend iconType="circle" wrapperStyle={{fontSize: '12px'}} />
                <Bar dataKey="completed" stackId="a" fill={COLORS[0]} />
                <Bar dataKey="remaining" stackId="a" fill={PASTEL_COLORS[4]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

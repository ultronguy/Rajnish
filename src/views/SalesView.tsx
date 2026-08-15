import React, { useState } from 'react';
import { 
  IndianRupee, 
  FileText, 
  FileSignature, 
  User, 
  Users, 
  CheckCircle,
  MoreVertical,
  ArrowRight,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

type PipelineStatus = 'Package Offered' | 'Negotiation' | 'Token Received' | 'Agreement Sent' | 'Converted' | 'Lost';

interface SalesDeal {
  id: string;
  clientName: string;
  packageName: string;
  value: number;
  status: PipelineStatus;
  date: string;
  lastAction: string;
}

const MOCK_DEALS: SalesDeal[] = [
  { id: '1', clientName: 'La’ora Skincare', packageName: 'Starter Launch', value: 30000, status: 'Package Offered', date: '2026-06-05', lastAction: 'Sent presentation' },
  { id: '2', clientName: 'Aromus Perfume', packageName: 'Growth Launch', value: 75000, status: 'Negotiation', date: '2026-06-04', lastAction: 'Call scheduled' },
  { id: '3', clientName: 'Ayurveda Shots', packageName: 'Premium Launch', value: 150000, status: 'Token Received', date: '2026-06-06', lastAction: 'Payment verified' },
  { id: '4', clientName: 'Glow Serum', packageName: 'Growth Launch', value: 75000, status: 'Agreement Sent', date: '2026-06-05', lastAction: 'Awaiting signature' },
  { id: '5', clientName: 'Hair Oil Brand', packageName: 'Premium Launch', value: 150000, status: 'Converted', date: '2026-06-03', lastAction: 'Onboarding started' },
  { id: '6', clientName: 'Face Wash Co', packageName: 'Starter Launch', value: 30000, status: 'Package Offered', date: '2026-06-07', lastAction: 'Emailed package details' },
  { id: '7', clientName: 'Body Scrub', packageName: 'Growth Launch', value: 75000, status: 'Lost', date: '2026-06-01', lastAction: 'Budget constraints' },
];

const HIGHLIGHTED_PACKAGES = [
  {
    name: 'Starter Launch',
    client: 'La’ora Skincare',
    total: 30000,
    token: 10000,
    pending: 20000,
    invoiceStatus: 'Sent',
    agreementStatus: 'Pending',
    salesOwner: 'Rajnish',
    clientCoordinator: 'Sarah',
    onboardingStatus: 'Not Started',
    color: 'from-blue-400 to-indigo-500',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(99,102,241,0.4)]'
  },
  {
    name: 'Growth Launch',
    client: 'Glow Serum',
    total: 75000,
    token: 25000,
    pending: 50000,
    invoiceStatus: 'Paid (Token)',
    agreementStatus: 'Signed',
    salesOwner: 'Aisha',
    clientCoordinator: 'Mike',
    onboardingStatus: 'In Progress',
    color: 'from-purple-400 to-[#913BFF]',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(145,59,255,0.4)]'
  },
  {
    name: 'Premium Launch',
    client: 'Ayurveda Shots',
    total: 150000,
    token: 50000,
    pending: 100000,
    invoiceStatus: 'Fully Paid',
    agreementStatus: 'Signed',
    salesOwner: 'Rajnish',
    clientCoordinator: 'Emma',
    onboardingStatus: 'Completed',
    color: 'from-pink-400 to-rose-500',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(244,63,94,0.4)]'
  }
];

const PIPELINE_STATUSES: PipelineStatus[] = [
  'Package Offered', 'Negotiation', 'Token Received', 'Agreement Sent', 'Converted', 'Lost'
];

export default function SalesView() {
  const [deals, setDeals] = useLocalStorage<SalesDeal[]>('veda-sales-deals', MOCK_DEALS);

  return (
    <div className="space-y-6 h-full flex flex-col pb-8">
      
      {/* Packages Overview */}
      <div className="shrink-0">
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-[18px] font-bold text-slate-800">Active Packages</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#913BFF] rounded-xl text-[13px] font-semibold border border-slate-100 shadow-sm hover:bg-slate-50 transition-colors">
            <Plus className="w-4 h-4" />
            New Deal
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {HIGHLIGHTED_PACKAGES.map((pkg, idx) => (
            <div key={idx} className={cn("rounded-[2rem] p-6 text-white transform hover:scale-[1.02] transition-transform bg-gradient-to-br", pkg.color, pkg.shadow)}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-[20px] font-bold tracking-tight mb-1">₹{pkg.total.toLocaleString('en-IN')}</h3>
                  <p className="text-[14px] font-medium text-white/90">{pkg.name}</p>
                </div>
                <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                  <IndianRupee className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm border border-white/10">
                  <p className="text-[11px] font-medium text-white/80 uppercase tracking-wider mb-1">Token</p>
                  <p className="text-[14px] font-bold">₹{pkg.token.toLocaleString('en-IN')}</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm border border-white/10">
                  <p className="text-[11px] font-medium text-white/80 uppercase tracking-wider mb-1">Pending</p>
                  <p className="text-[14px] font-bold">₹{pkg.pending.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6 bg-white/10 rounded-xl p-4 border border-white/10">
                <div className="flex items-center justify-between text-[13px]">
                  <div className="flex items-center gap-2 text-white/90">
                    <FileText className="w-4 h-4" /> Invoice
                  </div>
                  <span className="font-semibold">{pkg.invoiceStatus}</span>
                </div>
                <div className="flex items-center justify-between text-[13px]">
                  <div className="flex items-center gap-2 text-white/90">
                    <FileSignature className="w-4 h-4" /> Agreement
                  </div>
                  <span className="font-semibold">{pkg.agreementStatus}</span>
                </div>
                <div className="flex items-center justify-between text-[13px]">
                  <div className="flex items-center gap-2 text-white/90">
                    <CheckCircle className="w-4 h-4" /> Onboarding
                  </div>
                  <span className="font-semibold">{pkg.onboardingStatus}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/20 text-[12px]">
                <div className="flex items-center gap-1.5 font-medium">
                  <User className="w-3.5 h-3.5" />
                  Sales: <span className="font-bold">{pkg.salesOwner}</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <Users className="w-3.5 h-3.5" />
                  Coord: <span className="font-bold">{pkg.clientCoordinator}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sales Pipeline */}
      <div className="flex-1 flex flex-col min-h-[400px]">
        <h2 className="text-[18px] font-bold text-slate-800 mb-4 px-1 mt-2">Sales Pipeline</h2>
        <div className="flex-1 overflow-x-auto hidden-scrollbar flex gap-6 pb-4">
          {PIPELINE_STATUSES.map(status => {
            const statusDeals = deals.filter(d => d.status === status);
            return (
              <div key={status} className="flex-shrink-0 w-80 flex flex-col bg-slate-50/50 rounded-[2rem] p-4 border border-slate-100 h-full">
                <div className="flex items-center justify-between mb-4 px-2 pt-2">
                  <h3 className="text-[14px] font-bold text-slate-800">{status}</h3>
                  <span className="bg-white text-slate-500 px-2.5 py-0.5 rounded-full text-[12px] font-bold shadow-sm border border-slate-100">{statusDeals.length}</span>
                </div>
                <div className="flex flex-col gap-4 overflow-y-auto hidden-scrollbar pb-2">
                  {statusDeals.map(deal => (
                    <div key={deal.id} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-[14px] font-bold text-slate-800">{deal.clientName}</h4>
                        <button className="text-slate-300 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4">
                         <span className="text-[12px] font-semibold text-[#913BFF] bg-[#913BFF]/5 px-2 py-1 rounded-md">{deal.packageName}</span>
                         <span className="text-[13px] font-bold text-slate-700">₹{deal.value.toLocaleString('en-IN')}</span>
                      </div>
                      
                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-[12px]">
                         <span className="text-slate-500 truncate pr-2" title={deal.lastAction}>{deal.lastAction}</span>
                         <span className="text-slate-400 font-medium shrink-0">{new Date(deal.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>
                  ))}
                  {statusDeals.length === 0 && (
                    <div className="text-center py-6 text-[13px] text-slate-400 font-medium">
                      No deals in {status}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

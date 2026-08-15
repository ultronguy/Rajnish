import React, { useState } from 'react';
import { CheckCircle2, Circle, Search, ChevronRight, Briefcase, Percent } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CHECKLIST_ITEMS = [
  { id: 'brand_idea', label: 'Brand idea' },
  { id: 'product_category', label: 'Product category' },
  { id: 'target_audience', label: 'Target audience' },
  { id: 'budget', label: 'Budget' },
  { id: 'competitor_ref', label: 'Competitor references' },
  { id: 'brand_ref', label: 'Brand references' },
  { id: 'logo_pref', label: 'Logo preference' },
  { id: 'packaging_pref', label: 'Packaging preference' },
  { id: 'domain_pref', label: 'Domain preference' },
  { id: 'social_media', label: 'Social media details' },
  { id: 'gst_company', label: 'GST/company details' },
  { id: 'trademark', label: 'Trademark documents' },
  { id: 'product_req', label: 'Product requirement' },
  { id: 'manufacturing', label: 'Manufacturing preference' },
];

interface OnboardingClient {
  id: string;
  name: string;
  brand: string;
  checklist: Record<string, boolean>;
}

const mockClients: OnboardingClient[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    brand: 'La’ora Skincare',
    checklist: {
      brand_idea: true,
      product_category: true,
      target_audience: true,
      budget: true,
      competitor_ref: true,
      brand_ref: false,
      logo_pref: false,
      packaging_pref: false,
      domain_pref: false,
      social_media: false,
      gst_company: false,
      trademark: false,
      product_req: false,
      manufacturing: false,
    }
  },
  {
    id: '2',
    name: 'Michael Chen',
    brand: 'Aromus Perfume',
    checklist: {
      brand_idea: true,
      product_category: true,
      target_audience: true,
      budget: true,
      competitor_ref: true,
      brand_ref: true,
      logo_pref: true,
      packaging_pref: true,
      domain_pref: true,
      social_media: false,
      gst_company: false,
      trademark: false,
      product_req: false,
      manufacturing: false,
    }
  },
  {
    id: '3',
    name: 'Priya Patel',
    brand: 'Ayurveda Shots',
    checklist: {
      brand_idea: true,
      product_category: false,
      target_audience: false,
      budget: false,
      competitor_ref: false,
      brand_ref: false,
      logo_pref: false,
      packaging_pref: false,
      domain_pref: false,
      social_media: false,
      gst_company: false,
      trademark: false,
      product_req: false,
      manufacturing: false,
    }
  }
];

export default function OnboardingView() {
  const [clients, setClients] = useLocalStorage<OnboardingClient[]>('veda-onboarding-clients', mockClients);
  const [activeClientId, setActiveClientId] = useState<string>(clients[0]?.id || '');
  const [searchTerm, setSearchTerm] = useState('');

  const activeClient = clients.find(c => c.id === activeClientId);

  const toggleChecklistItem = (clientId: string, itemId: string) => {
    setClients(prev => prev.map(client => {
      if (client.id === clientId) {
        return {
          ...client,
          checklist: {
            ...client.checklist,
            [itemId]: !client.checklist[itemId]
          }
        };
      }
      return client;
    }));
  };

  const calculateProgress = (checklist: Record<string, boolean>) => {
    const total = CHECKLIST_ITEMS.length;
    const completed = Object.values(checklist).filter(Boolean).length;
    return Math.round((completed / total) * 100);
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      
      {/* Sidebar: Client List */}
      <div className="w-full lg:w-[350px] flex flex-col bg-white/60 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm shrink-0 h-[40vh] lg:h-full">
        <div className="p-5 border-b border-white/50 shrink-0">
          <h2 className="text-[18px] font-bold text-slate-800 mb-4">Onboarding Clients</h2>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search clients..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-800 transition-shadow placeholder:text-slate-400 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto hidden-scrollbar p-3 space-y-2">
          {filteredClients.map(client => {
            const progress = calculateProgress(client.checklist);
            const isActive = client.id === activeClientId;
            
            return (
              <button
                key={client.id}
                onClick={() => setActiveClientId(client.id)}
                className={cn(
                  "w-full text-left p-4 rounded-2xl transition-all border",
                  isActive 
                    ? "bg-white border-[#913BFF]/20 shadow-sm ring-1 ring-[#913BFF]/10" 
                    : "bg-transparent border-transparent hover:bg-white/50"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-[14px] font-bold text-slate-800">{client.name}</h3>
                    <p className="text-[12px] text-slate-500 font-medium">{client.brand}</p>
                  </div>
                  <ChevronRight className={cn("w-4 h-4 transition-colors", isActive ? "text-[#913BFF]" : "text-slate-300")} />
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] font-bold mb-1.5">
                    <span className="text-slate-500 uppercase tracking-widest">Progress</span>
                    <span className={cn(isActive ? "text-[#913BFF]" : "text-slate-700")}>{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-500", isActive ? "bg-[#913BFF]" : "bg-slate-300")} 
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: Checklist */}
      <div className="flex-1 flex flex-col bg-white/70 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm overflow-hidden min-h-[50vh]">
        {activeClient ? (
          <>
            <div className="p-6 sm:p-8 border-b border-white/50 shrink-0 bg-white/40">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#913BFF]/10 text-[#913BFF] px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider">
                      Onboarding
                    </span>
                  </div>
                  <h2 className="text-[24px] sm:text-[28px] font-bold text-slate-800 tracking-tight mb-1">
                    {activeClient.brand}
                  </h2>
                  <p className="text-[14px] text-slate-500 font-medium flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />
                    Client: {activeClient.name}
                  </p>
                </div>

                <div className="w-full sm:w-48 shrink-0 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-500 mb-2">
                    <Percent className="w-4 h-4" />
                    <span className="text-[12px] font-bold uppercase tracking-wider">Completion</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-[32px] font-bold leading-none text-[#913BFF] tracking-tight">
                      {calculateProgress(activeClient.checklist)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto hidden-scrollbar p-6 sm:p-8">
              <div className="max-w-2xl">
                <h3 className="text-[15px] font-bold text-slate-800 mb-6">Onboarding Checklist</h3>
                
                <div className="space-y-3">
                  {CHECKLIST_ITEMS.map((item) => {
                    const isChecked = activeClient.checklist[item.id];
                    return (
                      <div 
                        key={item.id}
                        onClick={() => toggleChecklistItem(activeClient.id, item.id)}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer group",
                          isChecked 
                            ? "bg-slate-50 border-slate-200" 
                            : "bg-white border-slate-100 shadow-sm hover:border-[#913BFF]/30 hover:shadow-md"
                        )}
                      >
                        <button className="shrink-0 transition-colors">
                          {isChecked ? (
                            <CheckCircle2 className="w-6 h-6 text-[#913BFF]" />
                          ) : (
                            <Circle className="w-6 h-6 text-slate-300 group-hover:text-[#913BFF]/50" />
                          )}
                        </button>
                        <span className={cn(
                          "text-[14px] font-medium transition-colors select-none",
                          isChecked ? "text-slate-400 line-through decoration-slate-300" : "text-slate-700"
                        )}>
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500">
            <h3 className="text-[18px] font-bold text-slate-700 mb-2">No Client Selected</h3>
            <p className="text-[14px]">Select a client from the list to view their onboarding progress.</p>
          </div>
        )}
      </div>

    </div>
  );
}

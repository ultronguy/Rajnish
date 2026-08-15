import React, { useState } from 'react';
import { 
  FileText, CheckCircle2, Clock, Calendar, MessageSquare, 
  Download, Upload, Play, Phone, Video, CreditCard, ChevronRight 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { teamMembers } from '../data/mockData';

export default function ClientPortalView() {
  const [activeTab, setActiveTab] = useState<'timeline' | 'files' | 'payments'>('timeline');

  return (
    <div className="h-full flex flex-col space-y-6">
      
      {/* Header Profile Dashboard */}
      <div className="bg-white/60 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm p-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#913BFF] opacity-5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full border-4 border-white shadow-md bg-gradient-to-tr from-[#FFD8B5] to-[#FF5C8A] flex items-center justify-center text-white text-xl font-bold">
              LS
            </div>
            <div>
              <p className="text-[12px] font-bold text-[#913BFF] uppercase tracking-widest mb-1">Client Portal</p>
              <h2 className="text-[24px] font-bold text-slate-800 leading-tight">La’ora Skincare</h2>
              <p className="text-[13px] text-slate-500 font-medium mt-1">Brand Launch Package</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white/70 p-3 pr-5 rounded-2xl border border-white shadow-sm shrink-0">
             <div className="relative">
               <img src={teamMembers[0].avatar} alt="" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full"></div>
             </div>
             <div>
               <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Your Coordinator</p>
               <h4 className="text-[14px] font-bold text-slate-800">{teamMembers[0].name}</h4>
             </div>
             <div className="flex items-center gap-2 ml-4 border-l border-slate-200 pl-4">
                <button className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-500 hover:text-[#913BFF] hover:bg-[#913BFF]/10 transition-colors">
                  <Phone className="w-4 h-4" />
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[13px] font-bold text-slate-500 uppercase tracking-widest">Project Progress</h3>
            <span className="text-2xl font-bold text-[#913BFF]">45%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#913BFF] rounded-full w-[45%]" />
          </div>
          <p className="text-[12px] font-medium text-slate-600 mt-3 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> Next: Logo Design Approval</p>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[13px] font-bold text-slate-500 uppercase tracking-widest">Next Meeting</h3>
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg"><Video className="w-4 h-4"/></span>
          </div>
          <h4 className="font-bold text-slate-800 text-[15px] mb-1">Brand Guideline Review</h4>
          <p className="text-[12px] font-medium text-slate-600 mb-3">June 10, 2026 • 10:00 AM AST</p>
          <button className="text-[12px] font-bold text-blue-600 hover:text-blue-700 underline underline-offset-2">Join Meeting</button>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm">
           <div className="flex items-center justify-between mb-2">
            <h3 className="text-[13px] font-bold text-slate-500 uppercase tracking-widest">Pending Action</h3>
            <span className="p-1.5 bg-amber-50 text-amber-600 rounded-lg"><CheckCircle2 className="w-4 h-4"/></span>
          </div>
          <h4 className="font-bold text-slate-800 text-[15px] mb-1">Questionnaire Needs Detail</h4>
          <p className="text-[12px] font-medium text-slate-600 mb-3">Please submit competitor links</p>
          <button className="text-[12px] font-bold text-amber-600 hover:text-amber-700 underline underline-offset-2">Complete Now</button>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="flex-1 bg-white/70 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm overflow-hidden flex flex-col">
        <div className="flex items-center gap-6 px-6 border-b border-white/50 bg-white/40 shrink-0">
          <button 
            onClick={() => setActiveTab('timeline')}
            className={cn("py-4 text-[13px] font-bold uppercase tracking-wider relative transition-colors", activeTab === 'timeline' ? "text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}
          >
            Milestones & Approvals
            {activeTab === 'timeline' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#913BFF] rounded-t-full"></span>}
          </button>
          <button 
            onClick={() => setActiveTab('files')}
            className={cn("py-4 text-[13px] font-bold uppercase tracking-wider relative transition-colors", activeTab === 'files' ? "text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}
          >
            Files & Documents
            {activeTab === 'files' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#913BFF] rounded-t-full"></span>}
          </button>
          <button 
            onClick={() => setActiveTab('payments')}
            className={cn("py-4 text-[13px] font-bold uppercase tracking-wider relative transition-colors", activeTab === 'payments' ? "text-[#913BFF]" : "text-slate-500 hover:text-slate-700")}
          >
            Invoices & Payments
            {activeTab === 'payments' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#913BFF] rounded-t-full"></span>}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto hidden-scrollbar p-6">
          
          {activeTab === 'timeline' && (
            <div className="max-w-3xl space-y-8 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-slate-200 before:to-transparent">
              
              {/* Completed */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-emerald-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 left-0 absolute md:static">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-white p-5 rounded-2xl border border-slate-100 shadow-sm ml-12 md:ml-0">
                  <span className="text-[11px] font-bold text-emerald-500 uppercase tracking-widest mb-1 block">Completed • Jun 1</span>
                  <h4 className="text-[15px] font-bold text-slate-800 mb-2">Onboarding & Questionnaire</h4>
                  <p className="text-[13px] text-slate-500 line-clamp-2">Brand vision, target audience, and initial ideas gathered.</p>
                </div>
              </div>

              {/* In Progress */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-[#913BFF] text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 left-0 absolute md:static">
                  <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></span>
                </div>
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-white p-5 rounded-2xl border-2 border-[#913BFF]/20 shadow-md ml-12 md:ml-0 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#913BFF]"></div>
                  <span className="text-[11px] font-bold text-[#913BFF] uppercase tracking-widest mb-1 block">In Progress • Due Jun 10</span>
                  <h4 className="text-[15px] font-bold text-slate-800 mb-2">Brand Strategy & Logo Design</h4>
                  <p className="text-[13px] text-slate-500 mb-4">We are currently sketching concepts and doing market research.</p>
                  <div className="flex gap-2">
                     <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-[12px] font-bold text-slate-600 transition-colors">
                       <FileText className="w-3.5 h-3.5" /> View Drafts
                     </button>
                  </div>
                </div>
              </div>

               {/* Pending Client Action */}
               <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-amber-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 left-0 absolute md:static">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-amber-50 p-5 rounded-2xl border border-amber-200 shadow-sm ml-12 md:ml-0">
                  <span className="text-[11px] font-bold text-amber-600 uppercase tracking-widest mb-1 block">Requires Action</span>
                  <h4 className="text-[15px] font-bold text-slate-800 mb-2">Trademark Verification Documents</h4>
                  <p className="text-[13px] text-slate-600 mb-4">Please upload your ID proof and company registration details to proceed.</p>
                  <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white hover:bg-amber-100 rounded-lg text-[13px] font-bold text-amber-700 transition-colors border border-amber-200 shadow-sm">
                    <Upload className="w-4 h-4" /> Upload Documents
                  </button>
                </div>
              </div>

              {/* Future */}
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-slate-200 text-slate-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 left-0 absolute md:static">
                  <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                </div>
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-white/50 p-5 rounded-2xl border border-slate-100 ml-12 md:ml-0">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Upcoming</span>
                  <h4 className="text-[15px] font-bold text-slate-800 mb-2">Packaging Design</h4>
                  <p className="text-[13px] text-slate-500 line-clamp-2">Will commence after logo approval.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {[
                 { name: 'Brand_Questionnaire_Answers.pdf', date: 'Jun 1, 2026', type: 'Required Info' },
                 { name: 'Competitor_Research_Draft.pdf', date: 'Jun 3, 2026', type: 'Research' },
                 { name: 'Moodboard_V1.png', date: 'Jun 5, 2026', type: 'Design' },
               ].map((file, i) => (
                 <div key={i} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group">
                   <div className="flex items-center gap-3 overflow-hidden">
                     <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                       <FileText className="w-5 h-5" />
                     </div>
                     <div className="overflow-hidden">
                       <h4 className="text-[13px] font-bold text-slate-800 truncate">{file.name}</h4>
                       <p className="text-[11px] text-slate-500 font-medium">{file.date} • {file.type}</p>
                     </div>
                   </div>
                   <button className="p-2 text-slate-300 hover:text-[#913BFF] bg-slate-50 hover:bg-[#913BFF]/10 rounded-lg transition-colors shrink-0">
                     <Download className="w-4 h-4" />
                   </button>
                 </div>
               ))}
               
               <div className="flex flex-col items-center justify-center p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer text-center">
                 <Upload className="w-6 h-6 mb-2 text-slate-400" />
                 <h4 className="text-[13px] font-bold text-slate-700">Upload a File</h4>
                 <p className="text-[11px] font-medium mt-1">Drag and drop or click here</p>
               </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="max-w-3xl">
               <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden text-left mb-6">
                 <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                   <div>
                     <h3 className="text-[16px] font-bold text-slate-800 leading-tight">Package: Brand Launch</h3>
                     <p className="text-[13px] text-slate-500 mt-1">Total: $5,000 + GST</p>
                   </div>
                   <div className="text-right">
                     <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Pending Balance</p>
                     <p className="text-2xl font-bold text-[#913BFF]">$2,500.00</p>
                   </div>
                 </div>
               </div>

               <h4 className="text-[13px] font-bold text-slate-800 mb-4 px-1">Invoices</h4>
               <div className="flex flex-col gap-3">
                 <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                       <CheckCircle2 className="w-5 h-5" />
                     </div>
                     <div>
                       <h5 className="text-[14px] font-bold text-slate-800">Advance Token</h5>
                       <p className="text-[12px] text-slate-500">Paid on Jun 1, 2026 • INV-2026-001</p>
                     </div>
                   </div>
                   <div className="text-right">
                     <p className="text-[14px] font-bold text-emerald-600">$2,500.00</p>
                     <button className="text-[11px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest underline mt-1">Receipt</button>
                   </div>
                 </div>

                 <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                       <Clock className="w-5 h-5" />
                     </div>
                     <div>
                       <h5 className="text-[14px] font-bold text-slate-800">Final Milestone Payment</h5>
                       <p className="text-[12px] text-slate-500">Due Jun 15, 2026 • INV-2026-002</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-4">
                     <div className="text-right hidden sm:block">
                       <p className="text-[14px] font-bold text-slate-800">$2,500.00</p>
                       <p className="text-[11px] font-medium text-amber-600">Pending</p>
                     </div>
                     <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-[12px] font-bold shadow-sm transition-colors">
                       <CreditCard className="w-4 h-4" /> Pay Now
                     </button>
                   </div>
                 </div>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

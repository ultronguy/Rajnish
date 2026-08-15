import React from 'react';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

interface AccessDeniedViewProps {
  onBackToDashboard: () => void;
}

export default function AccessDeniedView({ onBackToDashboard }: AccessDeniedViewProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="bg-white/50 backdrop-blur-md rounded-[2.5rem] p-12 text-center max-w-md border border-white soft-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <ShieldAlert className="w-48 h-48" />
        </div>
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-inner">
          <ShieldAlert className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-3 relative z-10">Access Denied</h2>
        <p className="text-slate-600 mb-10 relative z-10 leading-relaxed">
          You do not have permission to view this section based on your current role. Please contact the administrator.
        </p>
        
        <button 
          onClick={onBackToDashboard}
          className="flex items-center justify-center gap-2 bg-[#913BFF] text-white px-6 py-3.5 rounded-2xl font-semibold shadow-md shadow-[#913BFF]/20 hover:bg-[#7A2BE0] hover:shadow-lg transition-all w-full relative z-10 active:scale-[0.98]"
        >
          <ArrowLeft className="w-5 h-5" />
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

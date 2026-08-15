import React, { useState } from 'react';
import { Rocket, Mail, Lock, ArrowRight, Server, Briefcase, Zap, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_USERS } from '../types/auth';

export default function LoginView() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== '123456') {
      setError('Invalid email or password');
      return;
    }
    const success = login(email);
    if (!success) {
      setError('User not found. Try a demo account below.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8EA7FF] via-[#7BE7F2] to-[#FFD8B5] flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-2xl border border-white rounded-[32px] shadow-[0_20px_80px_-20px_rgba(142,167,255,0.6)] w-full max-w-6xl mt-8 mb-8 overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left Side: Branding / Intro */}
        <div className="lg:w-1/2 p-8 lg:p-12 xl:p-16 flex flex-col justify-between relative overflow-hidden bg-gradient-to-b from-[#4A72FF] via-[#A555EC] to-[#FF5C8A]">
          <div className="absolute inset-0 bg-white/5 mix-blend-overlay pointer-events-none"></div>
          
          <div className="flex items-center gap-3 relative z-10 mb-12">
            <Rocket className="w-10 h-10 text-white" />
            <h1 className="text-3xl font-bold text-white tracking-tight">LaunchVeda OS</h1>
          </div>
          
          <div className="relative z-10 text-white flex-1 flex flex-col justify-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">Manage Your Engine. <br/>Scale Your Impact.</h2>
            <p className="text-lg text-white/90 mb-10 max-w-md leading-relaxed">
              The internal operating system to drive client launches, track milestones, and orchestrate the team seamlessly.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
                 <ShieldCheck className="w-6 h-6 mb-2 text-white/80" />
                 <h4 className="font-semibold">Role Based</h4>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
                 <Zap className="w-6 h-6 mb-2 text-white/80" />
                 <h4 className="font-semibold">Workflow Sync</h4>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
                 <Briefcase className="w-6 h-6 mb-2 text-white/80" />
                 <h4 className="font-semibold">Client Portals</h4>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
                 <Server className="w-6 h-6 mb-2 text-white/80" />
                 <h4 className="font-semibold">Realtime Data</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:w-1/2 p-8 lg:p-12 xl:p-16 flex flex-col bg-white/50">
          <div className="max-w-md mx-auto w-full">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Welcome Back</h3>
            <p className="text-slate-500 mb-8">Sign in to your dashboard to continue.</p>
            
            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 outline outline-1 outline-red-200 rounded-2xl text-sm font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#913BFF] focus:border-transparent transition-all shadow-sm"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-1.5 ml-1">
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <a href="#" className="text-sm font-medium text-[#913BFF] hover:text-[#7A2BE0]">Forgot?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#913BFF] focus:border-transparent transition-all shadow-sm"
                    placeholder="Enter password (123456)"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#913BFF] text-white py-3.5 px-4 rounded-2xl font-semibold shadow-md shadow-[#913BFF]/20 hover:bg-[#7A2BE0] hover:shadow-lg transition-all active:scale-[0.98]"
              >
                Sign In <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-10">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-[#F4F6FB] sm:bg-[#F9FAFC] text-slate-500 rounded-full font-medium">Or demo as</span>
                </div>
              </div>

              <div className="mt-6 max-h-64 overflow-y-auto hidden-scrollbar border border-slate-100 rounded-2xl p-2 bg-white/40 shadow-inner">
                <div className="flex flex-wrap gap-2">
                  {MOCK_USERS.map((demoUser) => (
                    <button
                      key={demoUser.id}
                      onClick={() => setEmail(demoUser.email)}
                      className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all ${
                        email === demoUser.email 
                          ? 'bg-[#913BFF] text-white border-[#913BFF] shadow-sm' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-[#913BFF] hover:text-[#913BFF]'
                      }`}
                    >
                      {demoUser.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

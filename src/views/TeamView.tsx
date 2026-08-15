import React, { useState } from 'react';
import { teamMembers as mockTeamMembers } from '../data/mockData';
import { Mail, Briefcase, Plus, MoreVertical, X, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function TeamView() {
  const [teamMembers, setTeamMembers] = useLocalStorage('veda-team-members', mockTeamMembers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);

  const getRoleBadge = (role: string) => {
    switch(role) {
      case 'Admin': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Manager': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusDot = (status: string) => {
    switch(status) {
      case 'Online': return 'bg-emerald-400';
      case 'Busy': return 'bg-red-400';
      case 'Offline': return 'bg-slate-300';
      default: return 'bg-slate-300';
    }
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMember) {
      if (editingMember.id) {
        setTeamMembers(prev => prev.map(m => m.id === editingMember.id ? editingMember : m));
      } else {
        setTeamMembers(prev => [...prev, { 
          ...editingMember, 
          id: `tm-${Date.now()}`,
          avatar: editingMember.avatar || 'https://i.pravatar.cc/150?u=' + Date.now()
        }]);
      }
    }
    setIsModalOpen(false);
    setEditingMember(null);
  };

  const handleDeleteMember = () => {
    if (editingMember && editingMember.id && confirm('Are you sure you want to remove this member?')) {
      setTeamMembers(prev => prev.filter(m => m.id !== editingMember.id));
      setIsModalOpen(false);
      setEditingMember(null);
    }
  };

  const openNewMemberModal = () => {
    setEditingMember({
      id: '',
      name: '',
      email: '',
      role: 'Staff',
      status: 'Online',
      avatar: ''
    });
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center bg-white/50 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm shrink-0">
        <div>
          <h2 className="text-[20px] font-bold text-slate-800 flex items-center gap-2">Team Registry</h2>
          <p className="text-[12px] font-medium text-slate-500 mt-1">{teamMembers.length} active personnel</p>
        </div>
        <button onClick={openNewMemberModal} className="flex items-center gap-2 px-4 py-2.5 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hidden-scrollbar pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {teamMembers.map(member => (
            <div key={member.id} className="bg-white/70 backdrop-blur-md border border-white p-6 rounded-[1.5rem] flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all relative group cursor-pointer" onClick={() => { setEditingMember(member); setIsModalOpen(true); }}>
              <span className={cn("absolute top-5 left-5 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider border", getRoleBadge(member.role))}>
                {member.role}
              </span>
              <button 
                className="absolute top-5 right-5 text-slate-300 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100"
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingMember(member);
                  setIsModalOpen(true);
                }}
              >
                <MoreVertical className="w-4 h-4" />
              </button>
              
              <div className="relative mb-4 mt-8">
                <div className="w-20 h-20 rounded-full p-1 bg-white shadow-sm">
                  <img src={member.avatar || 'https://via.placeholder.com/150'} alt={member.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <span className={cn("absolute bottom-1 right-1 w-4 h-4 border-2 border-white rounded-full", getStatusDot(member.status))}></span>
              </div>
              <h3 className="font-bold text-[16px] text-slate-800">{member.name}</h3>
              <div className="text-[13px] text-slate-500 font-medium mb-6">{member.email}</div>
              
              <div className="mt-auto w-full pt-4 border-t border-slate-100 flex justify-center gap-6">
                <button className="text-slate-400 hover:text-[#913BFF] hover:bg-[#913BFF]/5 p-2 rounded-lg transition-colors">
                  <Mail className="w-5 h-5" />
                </button>
                <button className="text-slate-400 hover:text-[#913BFF] hover:bg-[#913BFF]/5 p-2 rounded-lg transition-colors">
                  <Briefcase className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && editingMember && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl relative overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white/80 backdrop-blur-md">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">
                {editingMember.id ? 'Edit Member' : 'Invite Member'}
              </h2>
              <button 
                onClick={() => { setIsModalOpen(false); setEditingMember(null); }}
                className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form id="member-form" onSubmit={handleSaveMember} className="p-6 space-y-5 overflow-y-auto hidden-scrollbar max-h-[60vh]">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Member Name</label>
                <input 
                  type="text" 
                  value={editingMember.name} 
                  onChange={e => setEditingMember({...editingMember, name: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Email</label>
                <input 
                  type="email" 
                  value={editingMember.email} 
                  onChange={e => setEditingMember({...editingMember, email: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Role</label>
                <select 
                  value={editingMember.role}
                  onChange={e => setEditingMember({...editingMember, role: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-bold text-slate-800"
                >
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Staff">Staff</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Status</label>
                <select 
                  value={editingMember.status}
                  onChange={e => setEditingMember({...editingMember, status: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-bold text-slate-800"
                >
                  <option value="Online">Online</option>
                  <option value="Busy">Busy</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
            </form>

            <div className="p-5 border-t border-slate-100 bg-white flex justify-between gap-3 shrink-0 rounded-b-[2rem]">
              <button 
                type="button" 
                onClick={handleDeleteMember}
                className="px-6 py-2.5 font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-[13px] transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4"/> Delete
              </button>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => { setIsModalOpen(false); setEditingMember(null); }}
                  className="px-6 py-2.5 font-bold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-[13px] transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  form="member-form"
                  className="px-6 py-2.5 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

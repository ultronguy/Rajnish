import React, { useState } from 'react';
import { clients as MOCK_CLIENTS, projects } from '../data/mockData';
import { Mail, Briefcase, Plus, MoreHorizontal, X, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function ClientsView() {
  const [clients, setClients] = useLocalStorage('veda-clients', MOCK_CLIENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<any>(null);

  const handleSaveClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClient) {
      if (editingClient.id) {
        setClients(prev => prev.map(c => c.id === editingClient.id ? editingClient : c));
      } else {
        setClients(prev => [...prev, { ...editingClient, id: `client-${Date.now()}` }]);
      }
    }
    setIsModalOpen(false);
    setEditingClient(null);
  };

  const handleDeleteClient = () => {
    if (editingClient && editingClient.id && confirm('Are you sure you want to delete this client?')) {
      setClients(prev => prev.filter(c => c.id !== editingClient.id));
      setIsModalOpen(false);
      setEditingClient(null);
    }
  };

  const openNewClientModal = () => {
    setEditingClient({
      id: '',
      name: '',
      company: '',
      email: '',
      onboardingProgress: 0,
      status: 'Active'
    });
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-end border-b border-[#E8E6E1] pb-4">
        <h2 className="text-xl font-serif italic text-[#1D1D1F]">Client Directory</h2>
        <button onClick={openNewClientModal} className="flex items-center gap-2 px-4 py-2 bg-[#1D1D1F] text-white text-[10px] uppercase font-bold tracking-widest hover:bg-black transition-colors rounded-lg">
          <Plus className="w-4 h-4" />
          Add Client
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hidden-scrollbar pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {clients.map(client => {
            const clientProjects = projects.filter(p => p.clientId === client.id);
            return (
              <div key={client.id} className="bg-white border border-[#E8E6E1] rounded-2xl p-6 relative group hover:border-[#1D1D1F] hover:shadow-md transition-all flex flex-col cursor-pointer" onClick={() => { setEditingClient(client); setIsModalOpen(true); }}>
                <button 
                  className="absolute top-4 right-4 p-2 text-[#A1A19A] hover:text-[#1D1D1F] transition-colors rounded-lg hover:bg-slate-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingClient(client);
                    setIsModalOpen(true);
                  }}
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
                
                <div className="flex flex-col mb-6 pt-2">
                  <h3 className="font-serif italic text-2xl text-[#1D1D1F] mb-1 truncate pr-8">{client.name}</h3>
                  <p className="text-[11px] font-bold text-[#8C8C86] uppercase tracking-wider">{client.company}</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-sm text-[#5E5E5E]">
                    <Mail className="w-4 h-4 text-[#A1A19A]" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#5E5E5E]">
                    <Briefcase className="w-4 h-4 text-[#A1A19A]" />
                    <span>{clientProjects.length} Active Projects</span>
                  </div>
                </div>

                <div className="mt-auto border-t border-[#F2F1ED] pt-4">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-bold text-[#8C8C86] uppercase tracking-widest">Onboarding</span>
                    <span className="text-xs font-serif italic text-[#1D1D1F]">{client.onboardingProgress}%</span>
                  </div>
                  <div className="h-[2px] w-full bg-[#E8E6E1] overflow-hidden rounded-full">
                    <div 
                      className={`h-full transition-all duration-500 rounded-full ${client.onboardingProgress === 100 ? 'bg-[#1D1D1F]' : 'bg-[#1D1D1F]/50'}`}
                      style={{ width: `${client.onboardingProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
          {clients.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500">
              No clients found. Click "Add Client" to create one.
            </div>
          )}
        </div>
      </div>

      {isModalOpen && editingClient && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl relative overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E6E1]">
              <h2 className="text-lg font-serif italic text-[#1D1D1F]">
                {editingClient.id ? 'Edit Client' : 'Add New Client'}
              </h2>
              <button 
                onClick={() => { setIsModalOpen(false); setEditingClient(null); }}
                className="p-2 text-[#A1A19A] hover:text-[#1D1D1F] rounded-lg hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form id="client-form" onSubmit={handleSaveClient} className="p-6 space-y-5 overflow-y-auto">
              <div>
                <label className="block text-[11px] font-bold text-[#8C8C86] uppercase tracking-wider mb-2">Client Name</label>
                <input 
                  type="text" 
                  value={editingClient.name} 
                  onChange={e => setEditingClient({...editingClient, name: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#1D1D1F] text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#8C8C86] uppercase tracking-wider mb-2">Company Name</label>
                <input 
                  type="text" 
                  value={editingClient.company} 
                  onChange={e => setEditingClient({...editingClient, company: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#1D1D1F] text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#8C8C86] uppercase tracking-wider mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={editingClient.email} 
                  onChange={e => setEditingClient({...editingClient, email: e.target.value})}
                  required
                  className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#1D1D1F] text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#8C8C86] uppercase tracking-wider mb-2">Onboarding Progress (%)</label>
                <input 
                  type="number" 
                  min="0"
                  max="100"
                  value={editingClient.onboardingProgress} 
                  onChange={e => setEditingClient({...editingClient, onboardingProgress: Number(e.target.value)})}
                  className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#1D1D1F] text-sm"
                />
              </div>
            </form>

            <div className="p-6 border-t border-[#E8E6E1] bg-slate-50 flex justify-between gap-3 shrink-0">
              <button 
                type="button" 
                onClick={handleDeleteClient}
                className="px-6 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4"/> Delete
              </button>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => { setIsModalOpen(false); setEditingClient(null); }}
                  className="px-6 py-2 text-[#5E5E5E] bg-white border border-[#E8E6E1] hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  form="client-form"
                  className="px-6 py-2 text-white bg-[#1D1D1F] hover:bg-black rounded-lg text-sm font-medium transition-colors"
                >
                  Save Client
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { leads as initialLeads } from '../data/mockData';
import { Lead, LeadStatus } from '../types';
import { Search, Filter, Phone, Mail, MoreVertical, Plus, MessageCircle, Columns, List, Edit2, X, MessageSquare, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../contexts/AuthContext';

type ViewMode = 'table' | 'kanban';

const LEAD_STATUSES: LeadStatus[] = [
  'New Lead', 'Contacted', 'Interested', 'Consultation Offered',
  'Payment Pending', 'Consultation Booked', 'Consultation Done',
  'Package Offered', 'Converted', 'Follow-up', 'Not Interested'
];

export default function CRMView() {
  const { user } = useAuth();
  const [leads, setLeads] = useLocalStorage<Lead[]>('veda-crm-leads', initialLeads);
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filters
  const [sourceFilter, setSourceFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [salesPersonFilter, setSalesPersonFilter] = useState('');

  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Partial<Lead> | null>(null);

  if (!user) return null;

  // Role-based visibility
  const accessibleLeads = user.role === 'SALES_EXECUTIVE' 
    ? leads.filter(l => l.assignedTo.toLowerCase().includes(user.name.split(' ')[0].toLowerCase()) || l.assignedTo === user.name)
    : leads;

  const filteredLeads = accessibleLeads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSource = sourceFilter ? lead.source === sourceFilter : true;
    const matchesCategory = categoryFilter ? lead.category === categoryFilter : true;
    const matchesStatus = statusFilter ? lead.status === statusFilter : true;
    const matchesSalesPerson = salesPersonFilter ? lead.assignedTo === salesPersonFilter : true;
    
    return matchesSearch && matchesSource && matchesCategory && matchesStatus && matchesSalesPerson;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'New Lead': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Contacted': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Interested': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Consultation Offered': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Payment Pending': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Consultation Booked': return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'Consultation Done': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Package Offered': return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'Converted': return 'bg-green-100 text-green-800 border-green-200';
      case 'Follow-up': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Not Interested': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const sources = Array.from(new Set(accessibleLeads.map(l => l.source))).filter(Boolean);
  const categories = Array.from(new Set(accessibleLeads.map(l => l.category))).filter(Boolean);
  const salesPersons = Array.from(new Set(accessibleLeads.map(l => l.assignedTo))).filter(Boolean);

  const handleSaveLead = () => {
    if (editingLead && editingLead.name && editingLead.email) {
      if (editingLead.id) {
        setLeads(prev => prev.map(l => l.id === editingLead.id ? editingLead as Lead : l));
      } else {
        const newLead: Lead = {
          ...editingLead,
          id: `lead-${Date.now()}`,
          dateAdded: new Date().toISOString(),
          assignedTo: user.role === 'SALES_EXECUTIVE' ? user.name : (editingLead.assignedTo || 'Unassigned')
        } as Lead;
        setLeads(prev => [newLead, ...prev]);
      }
      setIsNewLeadModalOpen(false);
      setEditingLead(null);
    }
  };

  const handleDeleteLead = () => {
    if (user.role === 'SALES_EXECUTIVE') {
      alert("You do not have permission to delete leads.");
      return;
    }
    if (editingLead && editingLead.id && confirm('Are you sure you want to delete this lead?')) {
      setLeads(prev => prev.filter(l => l.id !== editingLead.id));
      setIsNewLeadModalOpen(false);
      setEditingLead(null);
    }
  };

  const openNewLeadModal = () => {
    setEditingLead({
      name: '',
      email: '',
      phone: '',
      source: sources[0] || 'Website',
      category: categories[0] || 'Beauty',
      assignedTo: user.role === 'SALES_EXECUTIVE' ? user.name : (salesPersons[0] || 'Unassigned'),
      status: 'New Lead',
      notes: '',
      followUpDate: new Date().toISOString().split('T')[0]
    });
    setIsNewLeadModalOpen(true);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white/50 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm shrink-0">
        <div className="flex items-center gap-4 w-full xl:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-800 transition-shadow placeholder:text-slate-400 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex bg-white rounded-xl shadow-sm border border-slate-100 p-1">
            <button 
              onClick={() => setViewMode('table')}
              className={cn("p-1.5 rounded-lg transition-colors", viewMode === 'table' ? 'bg-slate-100 text-slate-800' : 'text-slate-400 hover:text-slate-600')}
            >
              <List className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('kanban')}
              className={cn("p-1.5 rounded-lg transition-colors", viewMode === 'kanban' ? 'bg-slate-100 text-slate-800' : 'text-slate-400 hover:text-slate-600')}
            >
              <Columns className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <select 
            value={sourceFilter} onChange={e => setSourceFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-slate-100 rounded-xl text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 shadow-sm"
          >
            <option value="">All Sources</option>
            {sources.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select 
            value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-slate-100 rounded-xl text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 shadow-sm"
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select 
            value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-slate-100 rounded-xl text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 shadow-sm"
          >
            <option value="">All Statuses</option>
            {LEAD_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select 
            value={salesPersonFilter} onChange={e => setSalesPersonFilter(e.target.value)}
            className="px-3 py-2.5 bg-white border border-slate-100 rounded-xl text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 shadow-sm"
          >
            <option value="">All Sales Reps</option>
            {salesPersons.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          
          <button 
            onClick={openNewLeadModal}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm ml-auto xl:ml-0"
          >
            <Plus className="w-4 h-4" />
            New Lead
          </button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <div className="bg-white/70 backdrop-blur-md border border-white rounded-[1.5rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] flex-1 overflow-hidden flex flex-col">
          <div className="overflow-x-hidden md:overflow-x-auto flex-1 hidden-scrollbar w-full">
            <table className="w-full text-left text-sm text-slate-600 min-w-full md:min-w-[1000px] block md:table">
              <thead className="bg-white/90 sticky top-0 z-10 backdrop-blur-md shadow-sm border-b border-slate-200/60 hidden md:table-header-group">
                <tr className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">
                  <th className="py-4 px-6 border-b border-white/50 whitespace-nowrap">Client info</th>
                  <th className="py-4 px-6 border-b border-white/50 whitespace-nowrap">Details</th>
                  <th className="py-4 px-6 border-b border-white/50 whitespace-nowrap">Status</th>
                  <th className="py-4 px-6 border-b border-white/50 whitespace-nowrap">Follow-up</th>
                  <th className="py-4 px-6 border-b border-white/50 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/50 block md:table-row-group">
                {filteredLeads.map((lead: Lead) => (
                  <tr key={lead.id} className="hover:bg-white/60 transition-colors flex flex-col md:table-row p-4 md:p-0 gap-2 md:gap-0 border-b border-slate-200 md:border-0 relative">
                    <td className="py-1 md:py-4 px-0 md:px-6 block md:table-cell">
                      <div className="font-bold text-slate-800 text-[14px] truncate">{lead.name}</div>
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-1 mt-1.5">
                         <div className="flex items-center gap-1.5 text-[12px] text-slate-500 font-medium whitespace-nowrap shrink-0">
                           <Phone className="w-3 h-3 text-[#913BFF] shrink-0" />
                           <span className="whitespace-nowrap">{lead.phone}</span>
                         </div>
                         <div className="flex items-center gap-1.5 text-[12px] text-slate-500 font-medium min-w-0">
                           <Mail className="w-3 h-3 text-[#913BFF] shrink-0" />
                           <span className="truncate">{lead.email}</span>
                         </div>
                      </div>
                    </td>
                    <td className="py-1 md:py-4 px-0 md:px-6 block md:table-cell">
                      <div className="flex flex-col md:flex-row gap-1.5 md:gap-4 md:items-center text-[12px] mt-2 md:mt-0">
                        <span className="font-medium text-slate-700 truncate min-w-0">Source: <span className="text-slate-500 font-normal">{lead.source}</span></span>
                        <span className="font-medium text-slate-700 truncate min-w-0">Category: <span className="text-slate-500 font-normal">{lead.category}</span></span>
                        <span className="font-medium text-slate-700 truncate min-w-0">Assigned: <span className="text-[#913BFF] font-semibold">{lead.assignedTo}</span></span>
                      </div>
                    </td>
                    <td className="py-1 md:py-4 px-0 md:px-6 block md:table-cell absolute md:static top-4 right-4">
                      <span className={cn(`inline-flex items-center px-2.5 py-1 rounded-md border text-[11px] font-bold whitespace-nowrap`, getStatusColor(lead.status))}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-1 md:py-4 px-0 md:px-6 block md:table-cell">
                      <div className="text-[13px] font-medium text-slate-600 whitespace-nowrap flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold text-slate-400 md:hidden">Follow-up:</span>
                        {new Date(lead.followUpDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 truncate max-w-[150px] md:max-w-[150px]" title={lead.notes}>{lead.notes}</div>
                    </td>
                    <td className="py-3 md:py-4 px-0 md:px-6 block md:table-cell border-t md:border-0 border-slate-100 mt-2 md:mt-0">
                      <div className="flex items-center md:justify-end gap-2">
                        <button className="inline-flex shrink-0 items-center justify-center w-8 h-8 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors border border-green-100" title="WhatsApp">
                          <MessageCircle className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingLead(lead)} className="inline-flex shrink-0 items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors border border-indigo-100" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredLeads.length === 0 && (
              <div className="p-12 text-center text-slate-400 font-medium">
                No leads found matching your filters.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-x-auto hidden-scrollbar flex gap-6 pb-4">
          {LEAD_STATUSES.map(status => {
            const statusLeads = filteredLeads.filter(l => l.status === status);
            return (
              <div key={status} className="flex-shrink-0 w-80 flex flex-col">
                <div className="flex items-center justify-between mb-4 px-1">
                  <h3 className="text-[14px] font-bold text-slate-800">{status}</h3>
                  <span className="bg-white/50 text-slate-500 px-2 py-0.5 rounded-full text-[11px] font-bold shadow-sm border border-white">{statusLeads.length}</span>
                </div>
                <div className="flex flex-col gap-4 overflow-y-auto hidden-scrollbar pb-2">
                  {statusLeads.map(lead => (
                    <div key={lead.id} className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => setEditingLead(lead)}>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-[14px] font-bold text-slate-800">{lead.name}</h4>
                        <div className="flex items-center gap-1">
                           <button className="text-slate-300 hover:text-green-500 transition-colors" title="WhatsApp">
                             <MessageCircle className="w-4 h-4" />
                           </button>
                        </div>
                      </div>
                      <div className="text-[12px] text-slate-500 font-medium mb-3 flex flex-col gap-1">
                        <span className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" /> {lead.phone}</span>
                        <span className="flex items-center gap-1.5"><List className="w-3 h-3 text-slate-400" /> {lead.category}</span>
                      </div>
                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-[11px]">
                         <span className="font-semibold text-slate-600 bg-slate-50 px-2 py-1 rounded-md">{lead.assignedTo}</span>
                         <span className="text-slate-400 font-medium">{new Date(lead.followUpDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New/Edit Lead Modal */}
      {(isNewLeadModalOpen || editingLead) && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto hidden-scrollbar shadow-2xl relative">
            <div className="sticky top-0 bg-white/80 backdrop-blur-md px-8 py-6 border-b border-slate-100 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                {editingLead ? 'Edit Lead' : 'Add New Lead'}
              </h2>
              <button 
                onClick={() => {
                  setIsNewLeadModalOpen(false);
                  setEditingLead(null);
                }}
                className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Client Name</label>
                    <input type="text" value={editingLead?.name || ''} onChange={e => setEditingLead({...editingLead, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Email</label>
                    <input type="email" value={editingLead?.email || ''} onChange={e => setEditingLead({...editingLead, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Phone</label>
                    <input type="text" value={editingLead?.phone || ''} onChange={e => setEditingLead({...editingLead, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Status</label>
                    <select value={editingLead?.status || 'New Lead'} onChange={e => setEditingLead({...editingLead, status: e.target.value as LeadStatus})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                      {LEAD_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Source</label>
                    <select value={editingLead?.source || ''} onChange={e => setEditingLead({...editingLead, source: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                       {sources.map((s, i) => <option key={i} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Product Category</label>
                    <select value={editingLead?.category || ''} onChange={e => setEditingLead({...editingLead, category: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                      {categories.map((c, i) => <option key={i} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Sales Person</label>
                    <select value={editingLead?.assignedTo || ''} onChange={e => setEditingLead({...editingLead, assignedTo: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                      {salesPersons.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Follow-up Date</label>
                    <input type="date" value={editingLead?.followUpDate?.split('T')[0] || ''} onChange={e => setEditingLead({...editingLead, followUpDate: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Notes</label>
                  <textarea rows={3} value={editingLead?.notes || ''} onChange={e => setEditingLead({...editingLead, notes: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium resize-none"></textarea>
                </div>
                
                <div className="pt-4 flex justify-between gap-3 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={handleDeleteLead}
                    className="px-6 py-3 font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl text-[13px] transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4"/> Delete
                  </button>
                  <div className="flex gap-3">
                    <button 
                      type="button" 
                      onClick={() => {
                        setIsNewLeadModalOpen(false);
                        setEditingLead(null);
                      }}
                      className="px-6 py-3 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl text-[13px] transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="button" 
                      onClick={handleSaveLead}
                      className="px-6 py-3 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md"
                    >
                      Save Lead
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

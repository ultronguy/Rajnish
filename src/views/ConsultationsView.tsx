import React, { useState } from 'react';
import { Search, Plus, Calendar, Clock, Video, FileText, CheckCircle, ExternalLink, MoreVertical, CreditCard, ArrowRight, User, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { Consultation, PaymentStatus, ConsultationStatus, ClosingStatus } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const MOCK_CONSULTATIONS: Consultation[] = Array.from({ length: 12 }, (_, i) => ({
  id: `cons-${i + 1}`,
  clientName: `Client Name ${i + 1}`,
  paymentStatus: ['Pending', 'Received', 'Paid'][i % 3] as PaymentStatus,
  assignedExpert: ['Dr. Sarah', 'Ayush Team', 'Emma Beauty', 'Rajnish'][i % 4],
  meetingDate: new Date(Date.now() + i * 86400000).toISOString().split('T')[0],
  meetingTime: ['10:00 AM', '02:00 PM', '04:30 PM'][i % 3],
  meetLink: 'https://meet.google.com/abc-defg-hij',
  notes: 'Initial skin analysis and routine checkup requested.',
  recommendation: 'Needs hydrating cleanser and vitamin C serum.',
  suggestedPackage: 'Premium Skincare Kit',
  closingStatus: ['Pending', 'Moved to Sales', 'Follow-up', 'Lost'][i % 4] as ClosingStatus,
  status: ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled'][i % 4] as ConsultationStatus,
}));

export default function ConsultationsView() {
  const [consultations, setConsultations] = useLocalStorage<Consultation[]>('veda-consultations', MOCK_CONSULTATIONS);

  const handleMarkReceived = (id: string) => {
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, paymentStatus: 'Received' as PaymentStatus } : c));
  };

  const handleMoveToSales = (id: string) => {
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, closingStatus: 'Moved to Sales' as ClosingStatus } : c));
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [filterExpert, setFilterExpert] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Consultation> | null>(null);

  const handleSaveConsultation = () => {
    if (editingItem && editingItem.clientName) {
      if (editingItem.id) {
        setConsultations(prev => prev.map(c => c.id === editingItem.id ? { ...c, ...editingItem } as Consultation : c));
      } else {
        const newConsultation: Consultation = {
          ...editingItem,
          id: `cons-${Date.now()}`,
          paymentStatus: editingItem.paymentStatus || 'Pending',
          assignedExpert: editingItem.assignedExpert || 'Unassigned',
          meetingDate: editingItem.meetingDate || new Date().toISOString().split('T')[0],
          meetingTime: editingItem.meetingTime || '09:00 AM',
          meetLink: editingItem.meetLink || '',
          notes: editingItem.notes || '',
          recommendation: editingItem.recommendation || '',
          suggestedPackage: editingItem.suggestedPackage || '',
          closingStatus: editingItem.closingStatus || 'Pending',
          status: editingItem.status || 'Scheduled'
        } as Consultation;
        setConsultations(prev => [newConsultation, ...prev]);
      }
      setIsModalOpen(false);
      setEditingItem(null);
    }
  };

  const handleDeleteConsultation = () => {
    if (editingItem && editingItem.id && confirm('Are you sure you want to delete this consultation?')) {
      setConsultations(prev => prev.filter(c => c.id !== editingItem.id));
      setIsModalOpen(false);
      setEditingItem(null);
    }
  };

  const experts = Array.from(new Set(consultations.map(c => c.assignedExpert)));
  
  const filteredData = consultations.filter(item => {
    const matchesSearch = item.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExpert = filterExpert ? item.assignedExpert === filterExpert : true;
    const matchesStatus = filterStatus ? item.status === filterStatus : true;
    return matchesSearch && matchesExpert && matchesStatus;
  });

  const getPaymentStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case 'Received':
      case 'Paid': return 'bg-green-100 text-green-700 border-green-200';
      case 'Pending': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Overdue': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusColor = (status: ConsultationStatus) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Rescheduled': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Cancelled': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 bg-white/50 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm shrink-0">
        <div className="flex items-center gap-4 w-full xl:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search clients..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] text-slate-800 transition-shadow placeholder:text-slate-400 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          <select 
            value={filterExpert} onChange={e => setFilterExpert(e.target.value)}
            className="px-3 py-2.5 bg-white border border-slate-100 rounded-xl text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 shadow-sm"
          >
            <option value="">All Experts</option>
            {experts.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
          <select 
            value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="px-3 py-2.5 bg-white border border-slate-100 rounded-xl text-[12px] font-medium focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 shadow-sm"
          >
            <option value="">All Statuses</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Rescheduled">Rescheduled</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          
          <button 
            onClick={() => {
              setEditingItem({
                clientName: '',
                assignedExpert: experts[0] || 'Unassigned',
                meetingDate: new Date().toISOString().split('T')[0],
                meetingTime: '10:00 AM',
                paymentStatus: 'Pending',
                status: 'Scheduled'
              });
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm ml-auto xl:ml-0"
          >
            <Plus className="w-4 h-4" />
            Book Consultation
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hidden-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredData.map(item => (
            <div key={item.id} className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-6 border border-white shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-[16px] mb-1">{item.clientName}</h3>
                  <div className="flex items-center gap-2 text-[13px] text-slate-500 font-medium">
                    <User className="w-4 h-4 text-[#913BFF]" />
                    {item.assignedExpert}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <span className={cn("px-2.5 py-1 rounded-md border text-[11px] font-bold whitespace-nowrap", getStatusColor(item.status))}>
                     {item.status}
                   </span>
                   <button onClick={() => { setEditingItem(item); setIsModalOpen(true); }} className="p-1 text-slate-400 hover:text-slate-800 transition-colors opacity-0 group-hover:opacity-100">
                     <MoreVertical className="w-4 h-4" />
                   </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Date</span>
                  </div>
                  <div className="text-[13px] font-semibold text-slate-800 tracking-tight">
                    {new Date(item.meetingDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Time</span>
                  </div>
                  <div className="text-[13px] font-semibold text-slate-800 tracking-tight">
                    {item.meetingTime}
                  </div>
                </div>
              </div>

              <div className="space-y-3 flex-1 mb-6">
                <div className="flex justify-between items-center bg-white rounded-xl p-3 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-indigo-500" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">₹499 Fee</div>
                      <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-full", getPaymentStatusColor(item.paymentStatus))}>
                        {item.paymentStatus}
                      </span>
                    </div>
                  </div>
                  {item.paymentStatus === 'Pending' && (
                    <button 
                      onClick={() => handleMarkReceived(item.id)}
                      className="text-[12px] font-bold text-[#913BFF] hover:text-[#802BEA] bg-[#913BFF]/5 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Mark Received
                    </button>
                  )}
                </div>

                <a href={item.meetLink} target="_blank" rel="noreferrer" className="flex justify-between items-center bg-white rounded-xl p-3 border border-slate-100 shadow-sm hover:border-slate-300 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                      <Video className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">Google Meet</div>
                      <div className="text-[12px] text-slate-700 font-medium truncate max-w-[120px]">
                        Join Meeting
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[12px] font-medium text-slate-500">
                  <span className="font-bold text-slate-600 block mb-0.5">Notes:</span>
                  <span className="truncate max-w-[150px] inline-block" title={item.notes}>{item.notes || 'No notes added'}</span>
                </div>
                <button 
                  onClick={() => handleMoveToSales(item.id)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-colors",
                    item.closingStatus === 'Moved to Sales' 
                      ? "bg-green-50 text-green-600 border border-green-200" 
                      : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
                  )}
                >
                  {item.closingStatus === 'Moved to Sales' ? 'In Pipeline' : 'Move to Sales'}
                  {item.closingStatus !== 'Moved to Sales' && <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          ))}
          {filteredData.length === 0 && (
             <div className="col-span-full py-12 text-center text-slate-500 font-medium bg-white/50 backdrop-blur-md rounded-[1.5rem] border border-white">
               No consultations found.
             </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto hidden-scrollbar shadow-2xl relative">
            <div className="sticky top-0 bg-white/80 backdrop-blur-md px-8 py-6 border-b border-slate-100 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                {editingItem ? 'Edit Consultation' : 'Book Consultation'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Client Name</label>
                    <input type="text" value={editingItem?.clientName || ''} onChange={e => setEditingItem({...editingItem, clientName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Assigned Expert</label>
                    <input type="text" value={editingItem?.assignedExpert || ''} onChange={e => setEditingItem({...editingItem, assignedExpert: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Meeting Date</label>
                    <input type="date" value={editingItem?.meetingDate?.split('T')[0] || ''} onChange={e => setEditingItem({...editingItem, meetingDate: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Meeting Time</label>
                    <input type="time" value={editingItem?.meetingTime ? editingItem.meetingTime.replace(/ AM| PM/, '') : ''} onChange={e => setEditingItem({...editingItem, meetingTime: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Google Meet Link</label>
                    <input type="url" value={editingItem?.meetLink || ''} onChange={e => setEditingItem({...editingItem, meetLink: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Payment Status (₹499)</label>
                    <select value={editingItem?.paymentStatus || 'Pending'} onChange={e => setEditingItem({...editingItem, paymentStatus: e.target.value as PaymentStatus})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                      <option value="Pending">Pending</option>
                      <option value="Received">Received</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Consultation Status</label>
                    <select value={editingItem?.status || 'Scheduled'} onChange={e => setEditingItem({...editingItem, status: e.target.value as ConsultationStatus})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                      <option value="Scheduled">Scheduled</option>
                      <option value="Rescheduled">Rescheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Closing Status</label>
                    <select value={editingItem?.closingStatus || 'Pending'} onChange={e => setEditingItem({...editingItem, closingStatus: e.target.value as ClosingStatus})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium">
                      <option value="Pending">Pending</option>
                      <option value="Moved to Sales">Moved to Sales</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-2 border-t border-slate-100 pt-6">
                  <h3 className="text-sm font-bold text-slate-800 mb-2">Expert Section</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Consultation Notes</label>
                      <textarea rows={3} value={editingItem?.notes || ''} onChange={e => setEditingItem({...editingItem, notes: e.target.value})} placeholder="Enter your detailed notes from the session..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium resize-none"></textarea>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Expert Recommendation</label>
                      <textarea rows={2} value={editingItem?.recommendation || ''} onChange={e => setEditingItem({...editingItem, recommendation: e.target.value})} placeholder="What do you recommend for this client?" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium resize-none"></textarea>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[12px] font-bold text-slate-600 uppercase tracking-widest block">Suggested Package</label>
                      <input type="text" value={editingItem?.suggestedPackage || ''} onChange={e => setEditingItem({...editingItem, suggestedPackage: e.target.value})} placeholder="e.g. Premium Skincare Kit" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] text-[13px] text-slate-800 transition-all font-medium" />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex justify-between gap-3 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={handleDeleteConsultation}
                    className="px-6 py-3 font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl text-[13px] transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4"/> Delete
                  </button>
                  <div className="flex gap-3">
                    <button 
                      type="button" 
                      onClick={() => {
                        setIsModalOpen(false);
                        setEditingItem(null);
                      }}
                      className="px-6 py-3 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl text-[13px] transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="button" 
                      onClick={handleSaveConsultation}
                      className="px-6 py-3 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md"
                    >
                      Save Consultation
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

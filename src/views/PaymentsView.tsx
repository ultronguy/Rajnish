import React, { useState, useEffect } from 'react';
import { CreditCard, Search, Plus, Filter, FileText, CheckCircle2, Clock, AlertCircle, X, Lock, Unlock, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../contexts/AuthContext';

type PaymentStatus = 'Pending' | 'Partial Paid' | 'Paid' | 'Overdue';

interface Payment {
  id: string;
  clientId: string;
  clientName: string;
  packageAmount: number;
  tokenAmount: number;
  pendingAmount: number;
  invoiceNumber: string;
  gstAmount: number;
  dueDate: string;
  status: PaymentStatus;
  serviceLocked: boolean;
  finalDeliveryStatus: 'Hold' | 'Released';
}

const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'pay-1',
    clientId: 'c-1',
    clientName: 'La’ora Skincare',
    packageAmount: 5000,
    tokenAmount: 2500,
    pendingAmount: 2500,
    invoiceNumber: 'INV-2026-001',
    gstAmount: 900,
    dueDate: '2026-06-15',
    status: 'Partial Paid',
    serviceLocked: false,
    finalDeliveryStatus: 'Hold'
  },
  {
    id: 'pay-2',
    clientId: 'c-2',
    clientName: 'Aromus Perfume',
    packageAmount: 8000,
    tokenAmount: 8000,
    pendingAmount: 0,
    invoiceNumber: 'INV-2026-002',
    gstAmount: 1440,
    dueDate: '2026-05-10',
    status: 'Paid',
    serviceLocked: false,
    finalDeliveryStatus: 'Released'
  },
  {
    id: 'pay-3',
    clientId: 'c-3',
    clientName: 'Demo Client',
    packageAmount: 3000,
    tokenAmount: 0,
    pendingAmount: 3000,
    invoiceNumber: 'INV-2026-003',
    gstAmount: 540,
    dueDate: '2026-06-05',
    status: 'Overdue',
    serviceLocked: true,
    finalDeliveryStatus: 'Hold'
  }
];

export default function PaymentsView() {
  const { user } = useAuth();
  const [payments, setPayments] = useLocalStorage<Payment[]>('veda-payments', MOCK_PAYMENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  if (!user) return null;

  // Role-based visibility
  const accessiblePayments = user.role === 'CLIENT'
    ? payments.filter(p => p.clientName.toLowerCase() === user.name.toLowerCase() || p.clientName.toLowerCase() === 'demo client')
    : payments;

  // Recalculate pending amount automatically when token or package changes
  useEffect(() => {
    if (selectedPayment) {
      const pending = Math.max(0, selectedPayment.packageAmount - selectedPayment.tokenAmount);
      let calculatedStatus = selectedPayment.status;
      if (pending === 0 && selectedPayment.packageAmount > 0) calculatedStatus = 'Paid';
      else if (pending < selectedPayment.packageAmount && pending > 0) calculatedStatus = 'Partial Paid';

      if (selectedPayment.pendingAmount !== pending) {
        setSelectedPayment(prev => prev ? { ...prev, pendingAmount: pending, status: calculatedStatus } : null);
      }
    }
  }, [selectedPayment?.packageAmount, selectedPayment?.tokenAmount]);

  const filteredPayments = accessiblePayments.filter(p => 
    p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: PaymentStatus) => {
    switch(status) {
      case 'Paid': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Partial Paid': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Overdue': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPayment) {
      if (selectedPayment.id) {
        setPayments(prev => prev.map(p => p.id === selectedPayment.id ? selectedPayment : p));
      } else {
        setPayments(prev => [...prev, { ...selectedPayment, id: `pay-${Date.now()}` }]);
      }
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (user.role === 'CLIENT') return;
    if (selectedPayment && selectedPayment.id && confirm('Are you sure you want to delete this payment record?')) {
      setPayments(prev => prev.filter(p => p.id !== selectedPayment.id));
      setIsModalOpen(false);
      setSelectedPayment(null);
    }
  };

  const openNewModal = () => {
    setSelectedPayment({
      id: '',
      clientId: '',
      clientName: '',
      packageAmount: 0,
      tokenAmount: 0,
      pendingAmount: 0,
      invoiceNumber: `INV-2026-00${payments.length + 1}`,
      gstAmount: 0,
      dueDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      serviceLocked: false,
      finalDeliveryStatus: 'Hold'
    });
    setIsModalOpen(true);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="bg-white/60 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm p-4 sm:p-5 shrink-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#913BFF]/10 rounded-xl text-[#913BFF]">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-slate-800 leading-tight">Payments & Invoicing</h2>
              <p className="text-[13px] text-slate-500 font-medium">Manage client payments and service access</p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <div className="relative flex-1 sm:w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <input 
                 type="text" 
                 placeholder="Search invoices..." 
                 value={searchTerm}
                 onChange={e => setSearchTerm(e.target.value)}
                 className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px]"
               />
             </div>
             {user.role !== 'CLIENT' && (
               <button onClick={openNewModal} className="flex items-center gap-2 px-4 py-2 bg-[#913BFF] text-white rounded-xl text-[13px] font-semibold hover:bg-[#802BEA] transition-colors shadow-sm whitespace-nowrap">
                 <Plus className="w-4 h-4" /> New Invoice
               </button>
             )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total {user.role === 'CLIENT' ? 'Invoiced' : 'Revenue'}</p>
            <p className="text-2xl font-bold text-slate-800">{formatCurrency(accessiblePayments.reduce((acc, p) => acc + p.packageAmount, 0))}</p>
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-1">{user.role === 'CLIENT' ? 'Paid' : 'Received'}</p>
            <p className="text-2xl font-bold text-emerald-600">{formatCurrency(accessiblePayments.reduce((acc, p) => acc + p.tokenAmount, 0))}</p>
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-1">Pending Balance</p>
            <p className="text-2xl font-bold text-blue-600">{formatCurrency(accessiblePayments.reduce((acc, p) => acc + p.pendingAmount, 0))}</p>
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-md rounded-[1.5rem] p-5 border border-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest mb-1">Overdue</p>
            <p className="text-2xl font-bold text-red-600">{formatCurrency(accessiblePayments.filter(p => p.status === 'Overdue').reduce((acc, p) => acc + p.pendingAmount, 0))}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white/70 backdrop-blur-md rounded-[1.5rem] border border-white shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-hidden md:overflow-x-auto">
          <table className="w-full text-left border-collapse block md:table">
            <thead className="hidden md:table-header-group">
              <tr className="bg-slate-50/50 border-b border-white">
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Invoice</th>
                {user.role !== 'CLIENT' && <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Client</th>}
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Amount & Tax</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Balance</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Due Date</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/50 block md:table-row-group">
              {filteredPayments.map(payment => (
                <tr key={payment.id} onClick={() => { if(user.role !== 'CLIENT') { setSelectedPayment(payment); setIsModalOpen(true); } }} className={cn("transition-colors group flex flex-col md:table-row p-4 md:p-0 gap-2 md:gap-0 border-b border-white/50 md:border-0 relative sm:bg-transparent", user.role !== 'CLIENT' ? "hover:bg-slate-50/50 cursor-pointer" : "")}>
                  <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell">
                    <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Invoice</div>
                    <div className="flex items-center gap-2">
                       <FileText className="w-4 h-4 text-slate-400" />
                       <span className={cn("text-[14px] md:text-[13px] font-bold text-slate-700 transition-colors", user.role !== 'CLIENT' && "group-hover:text-[#913BFF]")}>{payment.invoiceNumber}</span>
                    </div>
                  </td>
                  {user.role !== 'CLIENT' && (
                    <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell">
                      <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Client</div>
                      <span className="text-[14px] md:text-[13.5px] font-bold text-slate-800">{payment.clientName}</span>
                    </td>
                  )}
                  <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell">
                    <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Amount & Tax</div>
                    <div className="flex flex-col">
                       <span className="text-[14px] md:text-[13.5px] font-bold text-slate-800">{formatCurrency(payment.packageAmount)}</span>
                       <span className="text-[12px] md:text-[11px] text-slate-500 font-medium">GST: {formatCurrency(payment.gstAmount)}</span>
                    </div>
                  </td>
                  <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell">
                    <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Balance</div>
                    <div className="flex flex-col">
                       <span className="text-[14px] md:text-[13.5px] font-bold text-blue-600">{formatCurrency(payment.pendingAmount)} <span className="text-[11px] font-medium text-slate-400">pending</span></span>
                       <span className="text-[12px] md:text-[11px] text-emerald-600 font-medium">{formatCurrency(payment.tokenAmount)} paid</span>
                    </div>
                  </td>
                  <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell">
                    <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Due Date</div>
                    <span className="text-[13px] font-medium text-slate-600">
                      {new Date(payment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </td>
                  <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell md:absolute md:static top-4 right-4 absolute">
                    <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 hidden">Status</div>
                    <span className={cn("px-2.5 py-1 rounded-md text-[11px] font-bold border", getStatusColor(payment.status))}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-0 py-1 md:px-6 md:py-4 block md:table-cell">
                    <div className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Access</div>
                    <div className="flex flex-row md:flex-col gap-3 md:gap-1 items-center md:items-start">
                      <div className="flex items-center gap-1.5 text-[12px] md:text-[11px] font-bold">
                        {payment.serviceLocked ? (
                          <><Lock className="w-3.5 h-3.5 md:w-3 md:h-3 text-red-500" /><span className="text-red-600">Locked</span></>
                        ) : (
                          <><Unlock className="w-3.5 h-3.5 md:w-3 md:h-3 text-emerald-500" /><span className="text-emerald-600">Unlocked</span></>
                        )}
                      </div>
                      <div className="text-[12px] md:text-[11px] text-slate-500 font-medium whitespace-nowrap border-l md:border-0 pl-3 md:pl-0 border-slate-200">
                        Delivery: {payment.finalDeliveryStatus}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 && (
                <tr className="block md:table-row">
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500 font-medium block md:table-cell">
                    No payments found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && selectedPayment && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white/80 backdrop-blur-md">
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">{selectedPayment.id ? 'Edit Payment Record' : 'New Payment Record'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto hidden-scrollbar">
              <form id="payment-form" onSubmit={handleSave} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Client Name</label>
                    <input type="text" value={selectedPayment.clientName} onChange={e => setSelectedPayment({...selectedPayment, clientName: e.target.value})} required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-bold text-slate-800" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Invoice Number</label>
                    <input type="text" value={selectedPayment.invoiceNumber} onChange={e => setSelectedPayment({...selectedPayment, invoiceNumber: e.target.value})} required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-bold text-slate-800" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Package Amount</label>
                    <input type="number" value={selectedPayment.packageAmount} onChange={e => setSelectedPayment({...selectedPayment, packageAmount: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Token / Paid Amount</label>
                    <input type="number" value={selectedPayment.tokenAmount} onChange={e => setSelectedPayment({...selectedPayment, tokenAmount: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Pending Amount</label>
                    <input type="number" value={selectedPayment.pendingAmount} onChange={e => setSelectedPayment({...selectedPayment, pendingAmount: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">GST Amount</label>
                    <input type="number" value={selectedPayment.gstAmount} onChange={e => setSelectedPayment({...selectedPayment, gstAmount: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Due Date</label>
                    <input type="date" value={selectedPayment.dueDate} onChange={e => setSelectedPayment({...selectedPayment, dueDate: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-medium text-slate-800" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Payment Status</label>
                    <select value={selectedPayment.status} onChange={e => setSelectedPayment({...selectedPayment, status: e.target.value as PaymentStatus})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-bold text-slate-800">
                      <option value="Pending">Pending</option>
                      <option value="Partial Paid">Partial Paid</option>
                      <option value="Paid">Paid</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                  <h3 className="font-bold text-slate-800 text-sm">Access Control & Delivery</h3>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={selectedPayment.serviceLocked} onChange={e => setSelectedPayment({...selectedPayment, serviceLocked: e.target.checked})} className="w-4 h-4 rounded text-[#913BFF] focus:ring-[#913BFF]/20 border-slate-300" />
                      <div>
                        <div className="text-[13px] font-bold text-slate-800">Lock Service</div>
                        <div className="text-[11px] text-slate-500">Suspend client portal access</div>
                      </div>
                    </label>
                    
                    <div className="space-y-1.5 flex-1 max-w-[200px]">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Final Delivery</label>
                      <select value={selectedPayment.finalDeliveryStatus} onChange={e => setSelectedPayment({...selectedPayment, finalDeliveryStatus: e.target.value as 'Hold' | 'Released'})} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#913BFF]/20 text-[13px] font-bold text-slate-800">
                        <option value="Hold">Hold Final Files</option>
                        <option value="Released">Released (Delivered)</option>
                      </select>
                    </div>
                  </div>
                </div>

              </form>
            </div>
            
            <div className="p-5 border-t border-slate-100 bg-white shadow-sm shrink-0 flex justify-between gap-3 rounded-b-[2rem]">
               <button 
                 type="button" 
                 onClick={handleDelete} 
                 className="px-6 py-2.5 font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-[13px] transition-colors flex items-center justify-center gap-2"
               >
                 <Trash2 className="w-4 h-4"/> Delete
               </button>
               <div className="flex gap-3">
                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[13px] transition-colors">
                   Cancel
                 </button>
                 <button type="submit" form="payment-form" className="px-6 py-2.5 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md">
                   Save Payment
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

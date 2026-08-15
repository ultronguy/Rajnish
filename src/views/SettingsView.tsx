import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_USERS, User as AppUser, Role } from '../types/auth';
import { Settings, Users, Shield, Bell, Palette, CreditCard, X, Save } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { cn } from '../lib/utils';

export default function SettingsView() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [usersList, setUsersList] = useLocalStorage<AppUser[]>('veda-users-list', MOCK_USERS);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<Partial<AppUser> | null>(null);

  const canManageUsers = user?.role === 'SUPER_ADMIN' || user?.role === 'HR_MANAGER' || user?.role === 'CEO';

  const ALL_ROLES: Role[] = [
    'SUPER_ADMIN', 'CEO', 'SALES_HEAD', 'SALES_EXECUTIVE', 'PERFORMANCE_MARKETER',
    'PROJECT_MANAGER', 'CLIENT_COORDINATOR', 'CREATIVE_HEAD', 'GRAPHIC_DESIGNER',
    'VIDEO_EDITOR', 'IT_HEAD', 'DEVELOPER', 'SOCIAL_MEDIA_MANAGER', 'ECOMMERCE_EXPERT',
    'LEGAL_EXPERT', 'MANUFACTURING_HEAD', 'PROCUREMENT_MANAGER', 'HR_MANAGER',
    'ACCOUNTANT', 'CLIENT'
  ];

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !editingUser.name || !editingUser.email || !editingUser.role) return;

    if (editingUser.id) {
      setUsersList(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...editingUser } as AppUser : u));
    } else {
      const newUser: AppUser = {
        ...editingUser,
        id: `u-${Date.now()}`,
        status: editingUser.status || 'active',
        avatar: editingUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
        department: editingUser.department || 'General'
      } as AppUser;
      setUsersList(prev => [...prev, newUser]);
    }
    setIsUserModalOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="w-full flex-1">
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">Settings</h1>
          <p className="text-slate-500 font-medium">Manage your system configurations and team.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="glass-panel p-3">
            <nav className="flex flex-col gap-1">
              {[
                { id: 'users', label: 'User Management', icon: Users, show: canManageUsers },
                { id: 'roles', label: 'Roles & Permissions', icon: Shield, show: user?.role === 'SUPER_ADMIN' },
                { id: 'notifications', label: 'Notifications', icon: Bell, show: true },
                { id: 'portal', label: 'Client Portal', icon: Settings, show: canManageUsers },
                { id: 'payments', label: 'Payment Lock Settings', icon: CreditCard, show: user?.role === 'SUPER_ADMIN' || user?.role === 'CEO' },
                { id: 'theme', label: 'Brand Theme', icon: Palette, show: canManageUsers }
              ].map((tab) => tab.show && (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                    activeTab === tab.id 
                      ? 'bg-[#913BFF] text-white shadow-md' 
                      : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === 'users' && canManageUsers && (
            <div className="glass-panel p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Team Members</h2>
                  <p className="text-sm text-slate-500">Manage access and roles for your team.</p>
                </div>
                <button 
                  onClick={() => {
                    setEditingUser({ status: 'active', role: 'CLIENT', department: 'General' });
                    setIsUserModalOpen(true);
                  }}
                  className="bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-colors shadow-sm"
                >
                  + Add User
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="pb-3 pt-4 px-4 font-semibold text-slate-500 text-sm">Name</th>
                      <th className="pb-3 pt-4 px-4 font-semibold text-slate-500 text-sm">Role</th>
                      <th className="pb-3 pt-4 px-4 font-semibold text-slate-500 text-sm">Department</th>
                      <th className="pb-3 pt-4 px-4 font-semibold text-slate-500 text-sm">Status</th>
                      <th className="pb-3 pt-4 px-4 font-semibold text-slate-500 text-sm text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map((u) => (
                      <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full border border-slate-200" />
                            <div>
                              <p className="font-semibold text-slate-800 text-sm">{u.name}</p>
                              <p className="text-xs text-slate-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2.5 py-1 bg-[#913BFF]/10 text-[#913BFF] font-semibold text-[11px] rounded-lg tracking-wide uppercase whitespace-nowrap">
                            {u.role.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-slate-600 font-medium">
                          {u.department}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg ${
                            u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                          }`}>
                            {u.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button 
                            onClick={() => { setEditingUser(u); setIsUserModalOpen(true); }}
                            className="text-slate-400 hover:text-[#913BFF] text-sm font-semibold transition-colors"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab !== 'users' && (
            <div className="flex items-center justify-center p-20 glass-panel">
              <div className="text-center">
                <Settings className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Settings Module</h3>
                <p className="text-slate-500">This section is available in the full release coming soon.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {isUserModalOpen && editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md">
              <h2 className="text-lg font-bold text-slate-800">{editingUser.id ? 'Edit User' : 'Add New User'}</h2>
              <button 
                onClick={() => setIsUserModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSaveUser} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-slate-500 uppercase">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={editingUser.name || ''} 
                  onChange={e => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] transition-all text-[13px] font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-slate-500 uppercase">Email</label>
                <input 
                  type="email" 
                  required
                  value={editingUser.email || ''} 
                  onChange={e => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] transition-all text-[13px] font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-slate-500 uppercase">Role</label>
                  <select 
                    value={editingUser.role || 'CLIENT'} 
                    onChange={e => setEditingUser({ ...editingUser, role: e.target.value as Role })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] transition-all text-[13px] font-medium"
                  >
                    {ALL_ROLES.map(r => (
                      <option key={r} value={r}>{r.replace(/_/g, ' ')}</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[12px] font-bold text-slate-500 uppercase">Status</label>
                  <select 
                    value={editingUser.status || 'active'} 
                    onChange={e => setEditingUser({ ...editingUser, status: e.target.value as 'active' | 'inactive' })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] transition-all text-[13px] font-medium"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[12px] font-bold text-slate-500 uppercase">Department</label>
                <input 
                  type="text" 
                  value={editingUser.department || ''} 
                  onChange={e => setEditingUser({ ...editingUser, department: e.target.value })}
                  placeholder="e.g. Sales, Creative, Management"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#913BFF]/20 focus:border-[#913BFF] transition-all text-[13px] font-medium"
                />
              </div>

              {editingUser.id && (
                <div className="pt-2">
                  <p className="text-[12px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span>Send password reset link to this user?</span>
                    <button type="button" className="text-blue-600 font-bold hover:underline">Send Link</button>
                  </p>
                </div>
              )}

              <div className="pt-4 flex justify-end gap-3 mt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsUserModalOpen(false)}
                  className="px-6 py-2.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl text-[13px] transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 font-bold text-white bg-[#913BFF] hover:bg-[#802BEA] rounded-xl text-[13px] transition-colors shadow-md flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> Save User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

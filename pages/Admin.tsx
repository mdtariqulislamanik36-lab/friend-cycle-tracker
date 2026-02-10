
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { TRANSLATIONS } from '../constants';
import { ShieldAlert, Users, Settings, History, Lock, UserPlus, CheckCircle2, Trash2, X, Briefcase, CreditCard, AlertTriangle, Download, RefreshCcw } from 'lucide-react';
import { Role } from '../types';

interface ConfirmDeleteState {
  type: 'member' | 'project' | 'payment' | 'system_reset';
  id: string;
  name?: string;
}

const DeleteConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message,
  confirmText = "Yes, Remove",
  variant = "danger"
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onConfirm: () => void; 
  title: string; 
  message: string;
  confirmText?: string;
  variant?: "danger" | "warning";
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        <div className="p-8 text-center">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${variant === 'danger' ? 'bg-rose-50 text-rose-500' : 'bg-amber-50 text-amber-500'}`}>
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            {message}
          </p>
        </div>
        <div className="p-4 bg-slate-50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-slate-100 transition-colors active:scale-95"
          >
            No, Cancel
          </button>
          <button 
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 py-3 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-95 ${variant === 'danger' ? 'bg-rose-600 shadow-rose-600/20 hover:bg-rose-700' : 'bg-amber-600 shadow-amber-600/20 hover:bg-amber-700'}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

const AddUserModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { addUser } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'Member' as Role
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addUser(formData);
    setFormData({ name: '', email: '', password: '', phone: '', role: 'Member' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">Create New Member</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Full Name</label>
            <input 
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Ex: Tariqul Islam"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Email Address</label>
            <input 
              type="email"
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              placeholder="name@friendcycle.com"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Phone Number</label>
            <input 
              type="tel"
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
              placeholder="017XXXXXXXX"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Password</label>
              <input 
                type="password"
                required
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Initial Role</label>
              <select 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value as Role})}
              >
                <option value="Member">Member</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full py-3.5 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            Create Profile
          </button>
        </form>
      </div>
    </div>
  );
};

const Admin: React.FC = () => {
  const { 
    user, 
    auditLogs, 
    settings, 
    members, 
    projects, 
    payments, 
    updateSettings, 
    removeUser, 
    updateUserRole, 
    deleteProject, 
    deletePayment,
    addAuditLog
  } = useApp();
  const t = TRANSLATIONS[settings.language];
  
  const [formSettings, setFormSettings] = useState(settings);
  const [showSaved, setShowSaved] = useState(false);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'projects' | 'payments'>('members');
  
  // Custom Delete Confirmation State
  const [confirmDelete, setConfirmDelete] = useState<ConfirmDeleteState | null>(null);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formSettings);
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const handleBackup = () => {
    const data = {
      members,
      projects,
      payments,
      settings,
      auditLogs,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `friend_cycle_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addAuditLog('System Backup', 'Admin downloaded a full system data backup.');
  };

  const handleFactoryReset = () => {
    // Clear all app specific keys from localStorage
    const keysToClear = ['fct_members', 'fct_payments', 'fct_projects', 'fct_settings', 'fct_session_user'];
    keysToClear.forEach(key => localStorage.removeItem(key));
    // Log for system records before hard reload if possible (though state will be gone)
    window.location.reload();
  };

  const executeDeletion = () => {
    if (!confirmDelete) return;

    switch (confirmDelete.type) {
      case 'member':
        removeUser(confirmDelete.id);
        break;
      case 'project':
        deleteProject(confirmDelete.id);
        break;
      case 'payment':
        deletePayment(confirmDelete.id);
        break;
      case 'system_reset':
        handleFactoryReset();
        break;
    }
    setConfirmDelete(null);
  };

  const isAdmin = user?.role === 'Admin';

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{t.admin}</h2>
          <p className="text-slate-500">Group control center and audit logs.</p>
        </div>
        <button 
          onClick={() => setIsAddUserModalOpen(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
        >
          <UserPlus className="w-5 h-5" />
          Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          {/* Main Management Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex border-b border-slate-100 p-2 gap-2 bg-slate-50/30">
              <button 
                onClick={() => setActiveTab('members')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold uppercase transition-all ${activeTab === 'members' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Users className="w-4 h-4" /> Members
              </button>
              <button 
                onClick={() => setActiveTab('projects')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold uppercase transition-all ${activeTab === 'projects' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <Briefcase className="w-4 h-4" /> Projects
              </button>
              <button 
                onClick={() => setActiveTab('payments')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold uppercase transition-all ${activeTab === 'payments' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <CreditCard className="w-4 h-4" /> Payments
              </button>
            </div>

            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto custom-scrollbar">
              {activeTab === 'members' && members.map(member => (
                <div key={member.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm border border-slate-200 group-hover:border-emerald-200 group-hover:bg-emerald-50 transition-all">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-slate-900">{member.name}</p>
                        {member.id === user?.id && <span className="text-[8px] bg-slate-900 text-white px-1.5 py-0.5 rounded font-black uppercase">Me</span>}
                      </div>
                      <p className="text-[10px] text-slate-500 font-medium">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <select 
                      className="text-[11px] border border-slate-200 rounded-lg px-2 py-1.5 outline-none bg-white font-bold text-slate-600 focus:ring-1 focus:ring-emerald-500"
                      value={member.role}
                      onChange={(e) => updateUserRole(member.id, e.target.value as Role)}
                      disabled={member.id === user?.id}
                    >
                      <option value="Admin">Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="Member">Member</option>
                    </select>
                    <button 
                      onClick={() => setConfirmDelete({ type: 'member', id: member.id, name: member.name })}
                      disabled={member.id === user?.id}
                      className={`p-2 rounded-lg transition-all ${
                        member.id === user?.id 
                        ? 'text-slate-200 cursor-not-allowed' 
                        : 'text-slate-300 hover:text-rose-600 hover:bg-rose-50 active:scale-90'
                      }`}
                      title={member.id === user?.id ? "Cannot remove yourself" : "Remove profile"}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {activeTab === 'projects' && projects.map(project => (
                <div key={project.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-100">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{project.name}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">{project.sector} • {project.status}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setConfirmDelete({ type: 'project', id: project.id, name: project.name })}
                    className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {activeTab === 'payments' && payments.slice().reverse().map(payment => {
                const member = members.find(m => m.id === payment.memberId);
                return (
                  <div key={payment.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold border border-emerald-100">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{member?.name || 'Unknown'}</p>
                        <p className="text-[10px] text-slate-500 font-medium">
                          {payment.amount} BDT • Month: {payment.month}/{payment.year}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setConfirmDelete({ type: 'payment', id: payment.id, name: `payment from ${member?.name || 'Unknown'}` })}
                      className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      title="Delete Payment Record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}

              {((activeTab === 'members' && members.length === 0) || 
                (activeTab === 'projects' && projects.length === 0) || 
                (activeTab === 'payments' && payments.length === 0)) && (
                <div className="py-20 text-center">
                  <p className="text-slate-400 text-sm italic">No entries found for {activeTab}.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/30">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <History className="w-5 h-5 text-slate-600" />
                Audit Trail
              </h3>
            </div>
            <div className="p-0 overflow-y-auto max-h-[400px]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase border-b border-slate-100">
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Action</th>
                    <th className="px-6 py-3">Details</th>
                    <th className="px-6 py-3">Time</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-50">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-medium text-slate-900">{log.userName}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                          log.action.includes('Created') || log.action.includes('Added') ? 'bg-emerald-100 text-emerald-700' :
                          log.action.includes('Removed') || log.action.includes('Deleted') ? 'bg-rose-100 text-rose-700' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 max-w-[200px] truncate">{log.details}</td>
                      <td className="px-6 py-4 text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-slate-600" /> Global Settings
            </h3>
            <form onSubmit={handleSaveSettings} className="space-y-4">
              {showSaved && (
                <div className="bg-emerald-50 text-emerald-700 p-2 text-xs font-bold rounded-lg flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4" /> Changes saved successfully!
                </div>
              )}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Target Fund (BDT)</label>
                <input 
                  type="number" 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 font-bold" 
                  value={formSettings.targetFund}
                  onChange={e => setFormSettings({...formSettings, targetFund: Number(e.target.value)})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Monthly Installment</label>
                <input 
                  type="number" 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 font-bold" 
                  value={formSettings.monthlyInstallment}
                  onChange={e => setFormSettings({...formSettings, monthlyInstallment: Number(e.target.value)})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Reserve Rate (%)</label>
                <input 
                  type="number" 
                  step="0.1"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 font-bold" 
                  value={formSettings.reserveRate * 100}
                  onChange={e => setFormSettings({...formSettings, reserveRate: Number(e.target.value) / 100})}
                />
              </div>
              <button 
                type="submit"
                className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg active:scale-95"
              >
                Save All Changes
              </button>
            </form>
          </div>

          <div className="bg-rose-50 border border-rose-100 p-6 rounded-3xl">
            <h3 className="text-sm font-bold text-rose-900 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> System Recovery
            </h3>
            <div className="space-y-3">
              <button 
                onClick={handleBackup}
                disabled={!isAdmin}
                className="w-full flex items-center justify-between p-3 bg-white rounded-xl text-xs font-bold text-slate-700 border border-rose-200 hover:bg-rose-100 transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center gap-2"><Download className="w-4 h-4 text-emerald-500" /> Export Data Backup</span>
                {!isAdmin && <Lock className="w-3 h-3 text-rose-400 group-hover:scale-125 transition-transform" />}
              </button>
              
              <button 
                onClick={() => setConfirmDelete({ type: 'system_reset', id: 'global', name: 'Factory Reset' })}
                disabled={!isAdmin}
                className="w-full flex items-center justify-between p-3 bg-rose-600 rounded-xl text-xs font-bold text-white shadow-lg shadow-rose-600/20 hover:bg-rose-700 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center gap-2"><RefreshCcw className="w-4 h-4" /> Full System Reset</span>
                {!isAdmin && <Lock className="w-3 h-3 text-white/50" />}
              </button>
              
              {!isAdmin && (
                <p className="text-[10px] text-rose-600 font-bold text-center mt-2 italic">
                  * Restricted to Super Admin access only
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <AddUserModal isOpen={isAddUserModalOpen} onClose={() => setIsAddUserModalOpen(false)} />
      
      {/* Dynamic Confirmation Modals */}
      <DeleteConfirmationModal 
        isOpen={!!confirmDelete && confirmDelete.type !== 'system_reset'}
        onClose={() => setConfirmDelete(null)}
        onConfirm={executeDeletion}
        title={`Remove ${confirmDelete?.type}?`}
        message={`Are you sure you want to permanently delete ${confirmDelete?.name}? This action cannot be undone and will be logged in the audit trail.`}
      />

      <DeleteConfirmationModal 
        isOpen={!!confirmDelete && confirmDelete.type === 'system_reset'}
        onClose={() => setConfirmDelete(null)}
        onConfirm={executeDeletion}
        title="DANGER: Factory Reset"
        variant="danger"
        confirmText="Yes, Reset Everything"
        message="This will permanently delete ALL members, payments, projects, and custom settings stored in this browser. You will be logged out immediately. Continue with caution."
      />
    </div>
  );
};

export default Admin;

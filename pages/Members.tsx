
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { TRANSLATIONS } from '../constants';
import { Search, Filter, Plus, Phone, Mail, MoreVertical, CreditCard, CalendarCheck, Clock, CheckCircle } from 'lucide-react';

const Members: React.FC = () => {
  const { members, settings, payments } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const t = TRANSLATIONS[settings.language];

  const getMemberStats = (memberId: string) => {
    const memberPayments = payments.filter(p => p.memberId === memberId && p.status === 'Paid');
    const totalPaid = memberPayments.reduce((sum, p) => sum + p.amount, 0);
    const paidCount = memberPayments.length;
    
    // Simplification: Assume project started 4 months ago (Jan, Feb, Mar, Apr)
    const totalPossibleMonths = 4; 
    const pendingCount = Math.max(0, totalPossibleMonths - paidCount);
    
    // Last payment
    const sorted = [...memberPayments].sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      return b.month - a.month;
    });
    const lastPayment = sorted[0];

    return { totalPaid, paidCount, pendingCount, lastPayment };
  };

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{t.members}</h2>
          <p className="text-slate-500">Active participants in the 36-month investment cycle.</p>
        </div>
        <div className="flex items-center gap-2">
           <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search members..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <Filter className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => {
          const stats = getMemberStats(member.id);

          return (
            <div key={member.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition-all group border-b-4 border-b-emerald-500/0 hover:border-b-emerald-500">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 font-black text-xl border border-slate-100 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg leading-tight">{member.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                          member.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 
                          member.role === 'Manager' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {member.role}
                        </span>
                        {stats.pendingCount === 0 && <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />}
                      </div>
                    </div>
                  </div>
                  <button className="p-1 text-slate-300 hover:text-slate-600"><MoreVertical className="w-5 h-5" /></button>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                   <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Total Paid</p>
                      <p className="text-sm font-black text-emerald-600">{stats.totalPaid.toLocaleString()} <span className="text-[10px] font-bold">BDT</span></p>
                   </div>
                   <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</p>
                      <p className={`text-sm font-black ${stats.pendingCount === 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                        {stats.pendingCount === 0 ? 'Clear' : `${stats.pendingCount} Due`}
                      </p>
                   </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-400 flex items-center gap-1.5"><CalendarCheck className="w-3.5 h-3.5" /> Paid Months</span>
                    <span className="text-slate-900 font-bold">{stats.paidCount} / 36</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-400 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Last Pay</span>
                    <span className="text-slate-900 font-bold">{stats.lastPayment ? `${stats.lastPayment.month}/${stats.lastPayment.year}` : 'N/A'}</span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-slate-50/50 flex justify-between items-center border-t border-slate-100">
                <button className="text-xs font-bold text-slate-600 hover:text-emerald-600 hover:underline flex items-center gap-1.5 transition-colors">
                  <CreditCard className="w-4 h-4" /> Ledger
                </button>
                <div className="flex items-center gap-2">
                   <a href={`tel:${member.phone}`} className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400 hover:text-blue-500 hover:border-blue-200 transition-all"><Phone className="w-3.5 h-3.5" /></a>
                   <a href={`mailto:${member.email}`} className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 transition-all"><Mail className="w-3.5 h-3.5" /></a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Members;

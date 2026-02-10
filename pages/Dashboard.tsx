
import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { TRANSLATIONS } from '../constants';
import { 
  TrendingUp, 
  Wallet, 
  PiggyBank, 
  History, 
  ArrowUpRight, 
  ArrowDownRight,
  Target,
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { PaymentMethod } from '../types';

const StatCard = ({ title, value, icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-transform hover:scale-[1.02]">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-semibold ${trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(trend)}% vs last month
          </div>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
    </div>
  </div>
);

const ContributionModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { user, settings, submitPayment } = useApp();
  const [monthYear, setMonthYear] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
  const [amount, setAmount] = useState(settings.monthlyInstallment);
  const [method, setMethod] = useState<PaymentMethod>('bKash');
  const [txId, setTxId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  if (!isOpen) return null;

  // Fix: changed to async to handle Promise returned by submitPayment
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    setMessage(null);

    const [year, month] = monthYear.split('-').map(Number);
    
    if ((method as string) !== 'Cash' && !txId) {
      setMessage({ type: 'error', text: 'Transaction ID is required for digital payments.' });
      setIsSubmitting(false);
      return;
    }

    try {
      // Fix: added await for the asynchronous submitPayment call to resolve the result type
      const result = await submitPayment({
        memberId: user.id,
        month,
        year,
        amount,
        paymentMethod: method,
        transactionId: txId,
        paidAt: date,
        note
      });

      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          onClose();
          setMessage(null);
        }, 1500);
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An unexpected error occurred during submission.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="text-xl font-bold text-slate-900">Monthly Contribution</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {message && (
            <div className={`p-3 rounded-xl flex items-center gap-2 text-sm font-medium ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
              {message.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              {message.text}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Month (YYYY-MM)</label>
              <input 
                type="month" 
                required 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                value={monthYear}
                onChange={e => setMonthYear(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Amount (BDT)</label>
              <input 
                type="number" 
                required 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Payment Method</label>
              <select 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                value={method}
                onChange={e => setMethod(e.target.value as PaymentMethod)}
              >
                <option value="bKash">bKash</option>
                <option value="Nagad">Nagad</option>
                <option value="Bank">Bank Transfer</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Payment Date</label>
              <input 
                type="date" 
                required 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>
          </div>

          {method !== 'Cash' && (
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Transaction ID</label>
              <input 
                type="text" 
                placeholder="Enter Transaction ID"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-mono"
                value={txId}
                onChange={e => setTxId(e.target.value)}
                required
              />
            </div>
          )}

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Notes (Optional)</label>
            <textarea 
              rows={2}
              placeholder="Any additional information..."
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
              value={note}
              onChange={e => setNote(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full py-3.5 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all transform active:scale-[0.98] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? 'Submitting...' : 'Confirm Contribution'}
          </button>
        </form>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const { settings, payments, projects, members } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = TRANSLATIONS[settings.language];

  // Derive all data
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const totalCollected = useMemo(() => 
    payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0),
  [payments]);

  const thisMonthTotal = useMemo(() => 
    payments.filter(p => p.status === 'Paid' && p.month === currentMonth && p.year === currentYear)
            .reduce((sum, p) => sum + p.amount, 0),
  [payments, currentMonth, currentYear]);

  const totalInvested = projects.reduce((sum, p) => sum + p.investedAmount, 0);
  const totalProfit = projects.reduce((sum, p) => sum + p.actualReturn, 0);
  const reserveFund = totalProfit * settings.reserveRate;

  const progressPercentage = Math.min(Math.round((totalCollected / settings.targetFund) * 100), 100);

  // Dynamic Chart Data from real payments
  const monthlyGrowthData = useMemo(() => {
    const months: Record<string, number> = {};
    // Look at last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const m = d.getMonth() + 1;
      const y = d.getFullYear();
      const key = `${m}/${y}`;
      months[key] = payments
        .filter(p => p.status === 'Paid' && p.month === m && p.year === y)
        .reduce((sum, p) => sum + p.amount, 0);
    }
    
    return Object.entries(months).map(([key, amount]) => {
      const [m, y] = key.split('/').map(Number);
      return {
        month: new Date(y, m - 1).toLocaleString('default', { month: 'short' }),
        collected: amount
      };
    });
  }, [payments]);

  const paidMemberIds = new Set(
    payments.filter(p => p.status === 'Paid' && p.month === currentMonth && p.year === currentYear)
            .map(p => p.memberId)
  );
  const pendingMembers = members.filter(m => !paidMemberIds.has(m.id));

  const projectRoiData = projects.map(p => ({
    name: p.name,
    roi: p.expectedRoi,
    actual: p.actualReturn > 0 ? (p.actualReturn / p.investedAmount) * 100 : 0
  }));

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{t.dashboard}</h2>
          <p className="text-slate-500">Real-time group fund status for {now.toLocaleString('default', { month: 'long', year: 'numeric' })}.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
          >
            <PlusCircle className="w-5 h-5" />
            Monthly Contribution
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="This Month Collected" 
          value={`${thisMonthTotal.toLocaleString()} ${t.bdt}`} 
          icon={<Clock className="w-6 h-6 text-emerald-600" />}
          color="bg-emerald-50"
        />
        <StatCard 
          title={t.totalCollected} 
          value={`${totalCollected.toLocaleString()} ${t.bdt}`} 
          icon={<Wallet className="w-6 h-6 text-blue-600" />}
          color="bg-blue-50"
        />
        <StatCard 
          title={t.totalProfit} 
          value={`${totalProfit.toLocaleString()} ${t.bdt}`} 
          icon={<TrendingUp className="w-6 h-6 text-purple-600" />}
          color="bg-purple-50"
        />
        <StatCard 
          title={t.reserveFund} 
          value={`${reserveFund.toLocaleString()} ${t.bdt}`} 
          icon={<PiggyBank className="w-6 h-6 text-amber-600" />}
          color="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Contribution Growth</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-wider">Dynamic Stats</span>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyGrowthData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                <Line 
                  type="monotone" 
                  dataKey="collected" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Pending Members</h3>
            <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
              {pendingMembers.length} DUE
            </span>
          </div>
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {pendingMembers.length > 0 ? pendingMembers.map(member => (
              <div key={member.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-500 border border-slate-100 group-hover:bg-rose-50 group-hover:text-rose-600 transition-colors">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{member.name}</p>
                    <p className="text-[10px] text-slate-400 font-medium">Monthly Due: {settings.monthlyInstallment.toLocaleString()} BDT</p>
                  </div>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center h-48 text-center bg-emerald-50/50 rounded-2xl border border-dashed border-emerald-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2" />
                <p className="text-sm font-bold text-emerald-800">Month Clear!</p>
                <p className="text-[10px] text-emerald-600 mt-1 uppercase tracking-wider">All members have contributed</p>
              </div>
            )}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100">
             <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider mb-2">
               <span className="text-slate-400">{t.progressToGoal}</span>
               <span className="text-emerald-600">{progressPercentage}%</span>
             </div>
             <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-500" 
                  style={{ width: `${progressPercentage}%` }}
                />
             </div>
          </div>
        </div>
      </div>

      <ContributionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Dashboard;

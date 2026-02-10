
import React from 'react';
import { useApp } from '../AppContext';
import { TRANSLATIONS } from '../constants';
import { Shield, Lock, Users, PiggyBank, Scale } from 'lucide-react';

const PolicyCard = ({ icon, title, description }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex gap-6">
    <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const Policies: React.FC = () => {
  const { settings } = useApp();
  const t = TRANSLATIONS[settings.language];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">{t.policies}</h2>
        <p className="text-slate-500">The founding core principles that govern Friend Cycle investment.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <PolicyCard 
          icon={<Lock className="w-6 h-6" />}
          title="3-Year Lock Policy"
          description="Members are committed to a minimum investment period of 36 months. No withdrawals of capital or profit are permitted during this timeframe to ensure liquidity for long-term projects like property purchase."
        />
        <PolicyCard 
          icon={<Scale className="w-6 h-6" />}
          title="Equal Ownership Policy"
          description="Regardless of administrative roles, every member owns an equal 1/7th share of any property, asset, or business purchased using the group fund. Voting rights for new investments are equal."
        />
        <PolicyCard 
          icon={<PiggyBank className="w-6 h-6" />}
          title="5% Permanent Reserve Fund"
          description="To ensure the group's sustainability and cover unforeseen operational costs, 5% of every realized profit is automatically deducted and sent to the Permanent Reserve Fund."
        />
        <PolicyCard 
          icon={<Users className="w-6 h-6" />}
          title="Administrative Structure"
          description="The group consists of 1 Admin, 1 Manager, and 5 Members. The Manager oversees daily collection and project tracking, while the Admin handles major documentation and legal compliance."
        />
        <PolicyCard 
          icon={<Shield className="w-6 h-6" />}
          title="Default & Exit Protocol"
          description="In case of a missed payment for more than 3 months, the group may decide on a penalty or membership review. Exit before the 3-year mark requires finding a replacement member approved by the majority."
        />
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">Investment Roadmap</h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-sm">1</div>
              <div>
                <h4 className="font-bold">Year 1: Agriculture</h4>
                <p className="text-sm text-slate-400">High turnover crop investments to build initial capital liquidly.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-sm">2</div>
              <div>
                <h4 className="font-bold">Year 2: Fish Farming</h4>
                <p className="text-sm text-slate-400">Stable, long-term contracts with regional fisheries.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-sm">3</div>
              <div>
                <h4 className="font-bold">Year 3: Strategic Property</h4>
                <p className="text-sm text-slate-400">Consolidation of funds for land or commercial property acquisition.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
};

export default Policies;

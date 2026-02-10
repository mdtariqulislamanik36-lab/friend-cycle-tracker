
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { TRANSLATIONS } from '../constants';
import { Plus, Calendar, Tag, Info, ExternalLink, Download, FileText, X, CheckCircle2 } from 'lucide-react';
import { ProjectStatus } from '../types';

const AddProjectModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { addProject } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    sector: 'Agriculture',
    investedAmount: 50000,
    expectedRoi: 10,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
    status: 'Proposed' as ProjectStatus,
    notes: '',
    actualReturn: 0
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProject({ ...formData, documents: [] });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">Propose New Project</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Project Name</label>
            <input 
              required
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Sector</label>
              <select 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                value={formData.sector}
                onChange={e => setFormData({...formData, sector: e.target.value})}
              >
                <option>Agriculture</option>
                <option>Fisheries</option>
                <option>Real Estate</option>
                <option>SME Business</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
              <select 
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value as ProjectStatus})}
              >
                <option value="Proposed">Proposed</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Investment (BDT)</label>
              <input 
                type="number"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                value={formData.investedAmount}
                onChange={e => setFormData({...formData, investedAmount: Number(e.target.value)})}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Target ROI (%)</label>
              <input 
                type="number"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                value={formData.expectedRoi}
                onChange={e => setFormData({...formData, expectedRoi: Number(e.target.value)})}
              />
            </div>
          </div>
          <button type="submit" className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all">
            Create Project
          </button>
        </form>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const { projects, settings } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = TRANSLATIONS[settings.language];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{t.projects}</h2>
          <p className="text-slate-500">Planned 3-year investment trajectory.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          {t.addProject}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 pb-20">
        {projects.length > 0 ? projects.map((project) => {
          const reserve = project.actualReturn * settings.reserveRate;
          const netReturn = project.actualReturn - reserve;
          
          return (
            <div key={project.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:border-emerald-200 transition-colors">
              <div className="p-6 flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      project.status === 'Active' ? 'bg-blue-100 text-blue-700' : 
                      project.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {project.status}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{project.name}</h3>
                  </div>
                  <p className="text-slate-500 text-sm mb-6">{project.notes || 'No detailed description provided.'}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <Tag className="w-4 h-4" />
                        <span className="text-[11px] font-bold uppercase">{t.sector}</span>
                      </div>
                      <p className="font-semibold text-slate-900">{project.sector}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-[11px] font-bold uppercase text-[9px]">Start Date</span>
                      </div>
                      <p className="font-semibold text-slate-900 text-sm">
                        {new Date(project.startDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <Info className="w-4 h-4" />
                        <span className="text-[11px] font-bold uppercase">Target ROI</span>
                      </div>
                      <p className="font-bold text-emerald-600">{project.expectedRoi}%</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-[11px] font-bold uppercase">Actions</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-1 hover:bg-slate-100 rounded" title="Edit"><FileText className="w-4 h-4 text-slate-600" /></button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-72 bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Invested:</span>
                      <span className="font-bold text-slate-900">{project.investedAmount.toLocaleString()} {t.bdt}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">Gross Return:</span>
                      <span className="font-bold text-emerald-600">+{project.actualReturn.toLocaleString()} {t.bdt}</span>
                    </div>
                    <div className="h-px bg-slate-200 w-full" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-900">Est. Net:</span>
                      <span className="text-lg font-black text-emerald-600">{(project.investedAmount * (1 + project.expectedRoi/100)).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        }) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-400 font-medium">No projects added yet.</p>
          </div>
        )}
      </div>
      <AddProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Projects;

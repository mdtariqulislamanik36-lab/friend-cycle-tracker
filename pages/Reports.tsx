
import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { TRANSLATIONS } from '../constants';
import { FileDown, FileText, Table, PieChart as PieIcon, ChevronRight, Loader2, CheckCircle2 } from 'lucide-react';

const Reports: React.FC = () => {
  const { settings, payments, members, projects } = useApp();
  const [exporting, setExporting] = useState<string | null>(null);
  const t = TRANSLATIONS[settings.language];

  const generateCSV = (data: any[]) => {
    if (data.length === 0) return "No data available";
    const headers = Object.keys(data[0]).join(",");
    const rows = data.map(row => 
      Object.values(row).map(value => `"${value}"`).join(",")
    );
    return [headers, ...rows].join("\n");
  };

  const downloadFile = (content: string, fileName: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExport = (reportName: string, format: 'PDF' | 'Excel') => {
    const exportId = `${reportName}-${format}`;
    setExporting(exportId);

    // Simulated "Processing" time
    setTimeout(() => {
      let content = "";
      let fileName = `${reportName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}`;
      const extension = format === 'Excel' ? 'csv' : 'txt';
      const mimeType = format === 'Excel' ? 'text/csv' : 'text/plain';

      // Determine Data based on Report Name
      if (reportName.includes('Collection')) {
        const now = new Date();
        const data = payments
          .filter(p => p.month === now.getMonth() + 1 && p.year === now.getFullYear())
          .map(p => {
            const m = members.find(mem => mem.id === p.memberId);
            return { Member: m?.name, Amount: p.amount, Method: p.paymentMethod, Date: p.paidAt, Status: p.status };
          });
        content = generateCSV(data);
      } else if (reportName.includes('ROI')) {
        const data = projects.map(p => ({
          Project: p.name,
          Sector: p.sector,
          Invested: p.investedAmount,
          Expected_ROI: `${p.expectedRoi}%`,
          Actual_Return: p.actualReturn,
          Status: p.status
        }));
        content = generateCSV(data);
      } else if (reportName.includes('Reserve')) {
        const data = projects
          .filter(p => p.actualReturn > 0)
          .map(p => ({
            Project: p.name,
            Gross_Return: p.actualReturn,
            Reserve_Deduction: p.actualReturn * settings.reserveRate,
            Rate: `${settings.reserveRate * 100}%`
          }));
        content = generateCSV(data);
      } else {
        // Balance Sheet
        const totalColl = payments.reduce((s, p) => s + p.amount, 0);
        const totalInv = projects.reduce((s, p) => s + p.investedAmount, 0);
        const data = [{
          Metric: "Total Contributions",
          Value: totalColl
        }, {
          Metric: "Total Invested",
          Value: totalInv
        }, {
          Metric: "Net Liquidity",
          Value: totalColl - totalInv
        }];
        content = generateCSV(data);
      }

      downloadFile(content, `${fileName}.${extension}`, mimeType);
      setExporting(null);
    }, 1500);
  };

  const reportTypes = [
    { name: 'Monthly Collection Summary', icon: <Table className="w-5 h-5" />, desc: 'Status of all member installments for current month.' },
    { name: 'Project ROI Audit', icon: <PieIcon className="w-5 h-5" />, desc: 'Performance breakdown of active and completed projects.' },
    { name: 'Reserve Fund Statement', icon: <FileText className="w-5 h-5" />, desc: 'Accumulated 1% reserve funds and its usage logs.' },
    { name: 'Full Group Balance Sheet', icon: <FileDown className="w-5 h-5" />, desc: 'Comprehensive financial status of the group.' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">{t.reports}</h2>
        <p className="text-slate-500">Generate and export official group financial documentation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-emerald-500 transition-all group">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-emerald-600 transition-colors">
                  {report.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{report.name}</h4>
                  <p className="text-sm text-slate-500 leading-snug">{report.desc}</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button 
                onClick={() => handleExport(report.name, 'PDF')}
                disabled={exporting !== null}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
              >
                {exporting === `${report.name}-PDF` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
                Export PDF
              </button>
              <button 
                onClick={() => handleExport(report.name, 'Excel')}
                disabled={exporting !== null}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
              >
                {exporting === `${report.name}-Excel` ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
                Export Excel
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">Auto-Reporting</h3>
          <p className="text-slate-400 text-sm max-w-md">Our system generates individual member ledgers on the 1st of every month. Admins can verify then publish to the group dashboard.</p>
        </div>
        <button className="relative z-10 bg-emerald-500 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 active:scale-95">
          Review Monthly Cycle
        </button>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
};

export default Reports;

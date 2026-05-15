import { useState } from "react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import {
  ClipboardList, Search, Calendar, FlaskConical, Eye, Printer,
  ArrowUpRight, ArrowDownRight, Minus, AlertTriangle
} from "lucide-react";
import dummyData from "../data/dummy.json";

const flagIcon = {
  high: <ArrowUpRight className="w-3.5 h-3.5 text-red-500" />,  
  low: <ArrowDownRight className="w-3.5 h-3.5 text-amber-500" />,
  normal: <Minus className="w-3.5 h-3.5 text-emerald-500" />,
};

export function LabReportsPage() {
  const [labReports, setLabReports] = useState(dummyData.labReports);
  const [search, setSearch] = useState("");
  const [viewReport, setViewReport] = useState(null);

  const abnormalCount = labReports.filter(r => r.results.some(res => res.flag !== "normal")).length;

  const filtered = labReports.filter(r => {
    return r.patientName.toLowerCase().includes(search.toLowerCase()) ||
      r.testName.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      <div>
        <h1 className="text-2xl font-bold text-gray-800">Lab Reports</h1>
        <p className="text-sm text-gray-500 mt-1">
          View diagnostic results, radiology scans &amp; laboratory summaries
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Reports", value: labReports.length, color: "text-brand-500", icon: ClipboardList },
          { label: "Normal Results", value: labReports.length - abnormalCount, color: "text-emerald-600", icon: Eye },
          { label: "Abnormal Flags", value: abnormalCount, color: "text-red-600", icon: AlertTriangle },
        ].map(s => (
          <Card key={s.label} className="p-5 bg-white border border-gray-200">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-md bg-gray-50 ${s.color}`}><s.icon className="w-5 h-5" /></div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{s.label}</p>
                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Search */}
      <Card className="overflow-hidden bg-white">
        <div className="p-5 border-b border-gray-100">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search by patient, test or category..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-sm transition-all" />
          </div>
        </div>

        {/* Report list */}
        <div className="divide-y divide-gray-100">
          {filtered.map(report => {
            const hasAbnormal = report.results.some(r => r.flag !== "normal");
            return (
              <div key={report.id} onClick={() => setViewReport(report)} className="p-5 hover:bg-gray-50 transition-all group cursor-pointer">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-black text-sm ${hasAbnormal ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}`}>
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 group-hover:text-brand-500 transition-colors">{report.testName}</p>
                      <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                        <span className="flex items-center gap-1"><span className="not-italic normal-case text-gray-600">{report.patientName}</span></span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{report.date}</span>
                        <span>{report.category}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 italic">{report.summary}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 ml-16 sm:ml-0">
                    {hasAbnormal && <Badge variant="danger">Abnormal</Badge>}
                    <button onClick={(e) => { e.stopPropagation(); setViewReport(report); }} className="p-2 rounded-md bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 transition-colors cursor-pointer">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-sm text-slate-400">No lab reports found matching your criteria.</p>
            </div>
          )}
        </div>
      </Card>

      {/* Report Detail Modal */}
      <Modal isOpen={!!viewReport} onClose={() => setViewReport(null)} title="Lab Report Details" size="lg">
        {viewReport && (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-md bg-brand-500/10 flex items-center justify-center text-brand-500">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-800">{viewReport.testName}</h3>
                <p className="text-xs text-gray-400 font-bold">{viewReport.patientName} • {viewReport.date} • {viewReport.category}</p>
              </div>
            </div>

            {/* Summary */}
            <div className={`p-4 rounded-lg border ${viewReport.results.some(r => r.flag !== "normal") ? "bg-red-50 border-red-100" : "bg-emerald-50 border-emerald-100"}`}>
              <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-gray-400">Summary</p>
              <p className={`text-sm font-semibold ${viewReport.results.some(r => r.flag !== "normal") ? "text-red-700" : "text-emerald-700"}`}>{viewReport.summary}</p>
            </div>

            {/* Results table */}
            {viewReport.results.length > 0 && (
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Test Results</p>
                <div className="rounded-lg border border-gray-200 overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Parameter</th>
                        <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Value</th>
                        <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Ref. Range</th>
                        <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Flag</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {viewReport.results.map((res, i) => (
                        <tr key={i} className={res.flag !== "normal" ? "bg-red-50/50" : ""}>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-700">{res.parameter}</td>
                          <td className={`px-4 py-3 text-sm font-bold ${res.flag !== "normal" ? "text-red-600" : "text-gray-800"}`}>{res.value}</td>
                          <td className="px-4 py-3 text-sm text-gray-500">{res.range}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5">
                              {flagIcon[res.flag]}
                              <span className={`text-xs font-bold capitalize ${res.flag === "normal" ? "text-emerald-600" : res.flag === "high" ? "text-red-600" : "text-amber-600"}`}>{res.flag}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button onClick={() => window.print()} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gray-100 text-gray-700 text-sm font-bold hover:bg-gray-200 transition-colors cursor-pointer">
                <Printer className="w-4 h-4" /> Print Report
              </button>
              <button onClick={() => setViewReport(null)} className="flex-1 px-4 py-3 rounded-lg bg-brand-500 text-white text-sm font-bold hover:bg-orange-600 transition-all cursor-pointer">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

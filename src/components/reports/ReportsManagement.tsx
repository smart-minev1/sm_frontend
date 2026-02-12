import React, { useState } from 'react';
import { User } from '../../App';
import { mockReports } from '../../data/mockData';
import {
  FileText,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  MessageSquare,
  Upload,
  Plus,
  Filter,
  Search,
  ChevronRight,
  Shield,
  Clock,
  User as UserIcon,
  AlertTriangle
} from 'lucide-react';

interface ReportsManagementProps {
  user: User;
}

export default function ReportsManagement({ user }: ReportsManagementProps) {
  const [selectedReport, setSelectedReport] = useState<string | null>(mockReports[0].id);
  const [showNewReportModal, setShowNewReportModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReports = mockReports.filter(report => {
    const statusMatch = filterStatus === 'all' || report.status === filterStatus;
    const searchMatch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       report.description.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  const selectedReportData = filteredReports.find(r => r.id === selectedReport) || filteredReports[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-5 h-5 text-primary" />
            <h1 className="text-2xl font-bold text-white tracking-tight">Compliance & Reporting</h1>
          </div>
          <p className="text-white/40 text-sm">
            {user.role === 'site_manager' ? 'Draft and submit safety documentation' :
             user.role === 'managing_director' ? 'Review and approve enterprise reports' :
             'Centralized compliance audit logs'}
          </p>
        </div>
        {user.role === 'site_manager' && (
          <button
            onClick={() => setShowNewReportModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-amber-400 text-black font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <Plus className="w-5 h-5" />
            New Report
          </button>
        )}
      </div>

      {/* Filters & Actions */}
      <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-2">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, description or keyword..."
                className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20 transition-all"
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="appearance-none w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white cursor-pointer"
              >
                <option value="all" className="bg-[#0a0a0a]">All Statuses</option>
                <option value="pending" className="bg-[#0a0a0a]">Pending Review</option>
                <option value="approved" className="bg-[#0a0a0a]">Approved</option>
                <option value="needs_info" className="bg-[#0a0a0a]">Requires Info</option>
                <option value="rejected" className="bg-[#0a0a0a]">Rejected</option>
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90 pointer-events-none" />
            </div>
          </div>
          <div className="flex gap-3">
             <button className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-bold text-sm transition-all flex items-center justify-center gap-2">
                <Filter className="w-4 h-4" />
                Advanced
             </button>
          </div>
        </div>
      </div>

      {/* Reports Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Reports Navigation Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between px-2">
             <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Record Registry</h3>
             <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-full font-bold">{filteredReports.length} Items</span>
          </div>
          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden ${
                  selectedReport === report.id
                    ? 'bg-primary/5 border-primary shadow-[0_0_20px_rgba(212,175,55,0.05)]'
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                }`}
              >
                {selectedReport === report.id && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 blur-xl rounded-full" />
                )}
                <div className="flex items-start justify-between mb-3 relative z-10">
                  <h4 className={`font-bold text-sm pr-2 ${selectedReport === report.id ? 'text-primary' : 'text-white'}`}>{report.title}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest flex-shrink-0 ${
                    report.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' :
                    report.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                    report.status === 'needs_info' ? 'bg-primary/10 text-primary' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {report.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-4 relative z-10">
                   <Shield className="w-3 h-3 text-white/20" />
                   <p className="text-white/40 text-[11px] font-medium">{report.mineName}</p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-white/20 font-bold uppercase tracking-widest relative z-10">
                  <div className="flex items-center gap-1.5">
                    <UserIcon className="w-3 h-3" />
                    <span>{report.reportedBy.split(' ')[0]}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(report.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Document View */}
        <div className="lg:col-span-8">
          {selectedReportData ? (
            <div className="bg-white/5 rounded-3xl border border-white/10 overflow-hidden shadow-2xl animate-in slide-in-from-right-4 duration-500">
              {/* Report Header Banner */}
              <div className="bg-gradient-to-r from-primary to-amber-700 p-8">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                       <div className="flex items-center gap-2 mb-2">
                          <div className="px-2 py-0.5 bg-black/20 backdrop-blur-sm rounded-full text-[10px] font-black uppercase tracking-tighter text-white">Document ID: {selectedReportData.id.slice(0, 12)}</div>
                       </div>
                       <h2 className="text-3xl font-bold text-black tracking-tight">{selectedReportData.title}</h2>
                    </div>
                    <div className="flex flex-col items-end">
                       <div className="bg-black p-4 rounded-2xl border border-white/20 shadow-xl">
                          <p className="text-primary text-[10px] font-bold uppercase tracking-widest mb-1 text-center">Status</p>
                          <p className="text-white font-black text-sm uppercase tracking-widest">{selectedReportData.status.replace('_', ' ')}</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Meta Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                   <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Origin</p>
                      <p className="text-sm font-bold text-white truncate">{selectedReportData.mineName}</p>
                   </div>
                   <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Author</p>
                      <p className="text-sm font-bold text-white truncate">{selectedReportData.reportedBy}</p>
                   </div>
                   <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Category</p>
                      <p className="text-sm font-bold text-white truncate capitalize">{selectedReportData.type.replace('_', ' ')}</p>
                   </div>
                   <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Severity</p>
                      <p className={`text-sm font-bold uppercase tracking-widest ${
                        selectedReportData.severity === 'critical' ? 'text-red-500' :
                        selectedReportData.severity === 'high' ? 'text-orange-500' :
                        'text-primary'
                      }`}>{selectedReportData.severity}</p>
                   </div>
                </div>

                {/* Narrative Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                     Incident Narrative
                  </h3>
                  <div className="bg-black/40 rounded-2xl p-6 border border-white/5 leading-relaxed text-white/70 italic">
                    "{selectedReportData.description}"
                  </div>
                </div>

                {/* AI Safety Analysis */}
                {selectedReportData.aiAnalysis && (
                  <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                       <Zap className="w-24 h-24 text-primary" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                         <TrendingUp className="w-5 h-5 text-primary" />
                         <h3 className="text-lg font-bold text-primary tracking-tight">System AI Audit</h3>
                      </div>
                      <p className="text-white font-medium text-sm leading-relaxed">{selectedReportData.aiAnalysis}</p>
                    </div>
                  </div>
                )}

                {/* Evidence & Attachments */}
                {selectedReportData.attachments && selectedReportData.attachments.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">Verified Documentation</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedReportData.attachments.map((attachment, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 bg-black/60 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/10 transition-colors">
                               <FileText className="w-5 h-5 text-white/30 group-hover:text-primary" />
                            </div>
                            <span className="text-sm font-bold text-white/60 group-hover:text-white truncate transition-colors">{attachment}</span>
                          </div>
                          <button className="p-2 text-white/20 hover:text-primary transition-colors">
                            <Download className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-8 border-t border-white/10">
                  {user.role === 'managing_director' && selectedReportData.status === 'pending' && (
                    <div className="flex flex-wrap gap-3">
                      <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition-all">
                        <CheckCircle className="w-4 h-4" />
                        Authorize
                      </button>
                      <button className="flex items-center gap-2 px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-bold rounded-xl transition-all">
                        <MessageSquare className="w-4 h-4" />
                        Query Author
                      </button>
                      <button className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 font-bold rounded-xl transition-all">
                        <XCircle className="w-4 h-4" />
                        Decline
                      </button>
                    </div>
                  )}
                  <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl transition-all ml-auto group">
                    <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    Secure Export
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 rounded-3xl p-20 border border-white/10 text-center flex flex-col items-center justify-center">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <FileText className="w-12 h-12 text-white/10" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Registry Standby</h3>
              <p className="text-white/30 max-w-xs">Select a digital record from the left column to perform a compliance review.</p>
            </div>
          )}
        </div>
      </div>

      {/* New Report Modal */}
      {showNewReportModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-8">
               <div>
                  <h2 className="text-2xl font-bold text-white mb-1">New Safety Entry</h2>
                  <p className="text-white/40 text-sm">Fill in the official compliance record details.</p>
               </div>
               <button onClick={() => setShowNewReportModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <XCircle className="w-6 h-6 text-white/20" />
               </button>
            </div>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Documentation Title</label>
                <input
                  type="text"
                  className="w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20"
                  placeholder="e.g., Weekly Gas Level Audit - Sector 4"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-white/60 ml-1">Report Type</label>
                    <div className="relative">
                      <select className="appearance-none w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white">
                        <option>Safety Audit</option>
                        <option>Incident Report</option>
                        <option>Equipment Check</option>
                        <option>Compliance Log</option>
                      </select>
                      <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-bold text-white/60 ml-1">Severity Level</label>
                    <div className="relative">
                      <select className="appearance-none w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white">
                        <option>Normal</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Critical</option>
                      </select>
                      <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90" />
                    </div>
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Narrative Description</label>
                <textarea
                  rows={4}
                  className="w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20"
                  placeholder="Provide a detailed account of findings, observations, and immediate actions taken..."
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Evidence Upload</label>
                <div className="border-2 border-dashed border-white/10 rounded-2xl p-10 text-center hover:border-primary/50 transition-colors cursor-pointer group bg-white/5">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                     <Upload className="w-6 h-6 text-white/30 group-hover:text-primary" />
                  </div>
                  <p className="text-white/60 text-sm font-bold">Upload supporting documentation</p>
                  <p className="text-white/20 text-xs mt-1 uppercase tracking-widest">JPG, PNG, PDF (MAX 25MB)</p>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => setShowNewReportModal(false)}
                  className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all"
                >
                  Discard Draft
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-primary hover:bg-amber-400 text-black font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                >
                  Finalize & Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
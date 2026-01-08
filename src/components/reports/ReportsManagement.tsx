import React, { useState } from 'react';
import { User } from '../../App';
import { mockReports, mockMines } from '../../data/mockData';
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
  Search
} from 'lucide-react';

interface ReportsManagementProps {
  user: User;
}

export default function ReportsManagement({ user }: ReportsManagementProps) {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [showNewReportModal, setShowNewReportModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReports = mockReports.filter(report => {
    const statusMatch = filterStatus === 'all' || report.status === filterStatus;
    const searchMatch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       report.description.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  const selectedReportData = filteredReports.find(r => r.id === selectedReport);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900 dark:text-slate-100">Reports Management</h1>
          <p className="text-slate-600 dark:text-slate-400">
            {user.role === 'site_manager' ? 'Create and submit safety reports' :
             user.role === 'managing_director' ? 'Review and approve reports from all mines' :
             'Access compliance reports from all companies'}
          </p>
        </div>
        {user.role === 'site_manager' && (
          <button
            onClick={() => setShowNewReportModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Report
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Search Reports</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or description..."
                className="w-full pl-11 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
              />
            </div>
          </div>
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Filter by Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="needs_info">Needs Info</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List View */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-slate-900 dark:text-slate-100">All Reports ({filteredReports.length})</h3>
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedReport === report.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-slate-900 dark:text-slate-100 pr-2">{report.title}</h4>
                  <span className={`px-2 py-0.5 rounded text-white text-xs flex-shrink-0 ${
                    report.status === 'approved' ? 'bg-green-500' :
                    report.status === 'pending' ? 'bg-yellow-500' :
                    report.status === 'needs_info' ? 'bg-orange-500' :
                    'bg-red-500'
                  }`}>
                    {report.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-2">{report.mineName}</p>
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-500">
                  <span>{report.reportedBy}</span>
                  <span>{new Date(report.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail View */}
        <div className="lg:col-span-2">
          {selectedReportData ? (
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h2 className="text-slate-900 dark:text-slate-100 mb-2">{selectedReportData.title}</h2>
                  <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
                    <span>{selectedReportData.mineName}</span>
                    <span>•</span>
                    <span>{new Date(selectedReportData.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <span className={`px-4 py-2 rounded-lg text-white ${
                  selectedReportData.status === 'approved' ? 'bg-green-500' :
                  selectedReportData.status === 'pending' ? 'bg-yellow-500' :
                  selectedReportData.status === 'needs_info' ? 'bg-orange-500' :
                  'bg-red-500'
                }`}>
                  {selectedReportData.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>

              <div className="space-y-6">
                {/* Report Details */}
                <div>
                  <h3 className="text-slate-900 dark:text-slate-100 mb-2">Report Details</h3>
                  <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-slate-600 dark:text-slate-400">Reported By</p>
                        <p className="text-slate-900 dark:text-slate-100">{selectedReportData.reportedBy}</p>
                      </div>
                      <div>
                        <p className="text-slate-600 dark:text-slate-400">Role</p>
                        <p className="text-slate-900 dark:text-slate-100">{selectedReportData.role}</p>
                      </div>
                      <div>
                        <p className="text-slate-600 dark:text-slate-400">Type</p>
                        <p className="text-slate-900 dark:text-slate-100 capitalize">{selectedReportData.type.replace('_', ' ')}</p>
                      </div>
                      <div>
                        <p className="text-slate-600 dark:text-slate-400">Severity</p>
                        <p className={`capitalize ${
                          selectedReportData.severity === 'critical' ? 'text-red-600 dark:text-red-400' :
                          selectedReportData.severity === 'high' ? 'text-orange-600 dark:text-orange-400' :
                          selectedReportData.severity === 'medium' ? 'text-yellow-600 dark:text-yellow-400' :
                          'text-green-600 dark:text-green-400'
                        }`}>
                          {selectedReportData.severity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-slate-900 dark:text-slate-100 mb-2">Description</h3>
                  <p className="text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                    {selectedReportData.description}
                  </p>
                </div>

                {/* AI Analysis */}
                {selectedReportData.aiAnalysis && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <h3 className="text-blue-900 dark:text-blue-100 mb-2">AI Analysis</h3>
                    <p className="text-blue-800 dark:text-blue-200">{selectedReportData.aiAnalysis}</p>
                  </div>
                )}

                {/* Attachments */}
                {selectedReportData.attachments && selectedReportData.attachments.length > 0 && (
                  <div>
                    <h3 className="text-slate-900 dark:text-slate-100 mb-2">Attachments</h3>
                    <div className="space-y-2">
                      {selectedReportData.attachments.map((attachment, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-slate-400" />
                            <span className="text-slate-900 dark:text-slate-100">{attachment}</span>
                          </div>
                          <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors">
                            <Download className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                  {user.role === 'managing_director' && selectedReportData.status === 'pending' && (
                    <>
                      <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        Request Info
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </>
                  )}
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors ml-auto">
                    <Download className="w-4 h-4" />
                    Export PDF
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-xl p-12 border border-slate-200 dark:border-slate-700 text-center">
              <FileText className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400">Select a report to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* New Report Modal */}
      {showNewReportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-slate-900 dark:text-slate-100 mb-4">Create New Report</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-2">Report Title</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
                  placeholder="Enter report title"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-2">Type</label>
                <select className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100">
                  <option>Safety Check</option>
                  <option>Incident</option>
                  <option>Inspection</option>
                  <option>Compliance</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-2">Description</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
                  placeholder="Describe the incident or inspection findings..."
                ></textarea>
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-2">Attachments</label>
                <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-600 dark:text-slate-400">Click to upload or drag and drop</p>
                  <p className="text-slate-500 dark:text-slate-500">PDF, Images up to 10MB</p>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewReportModal(false)}
                  className="flex-1 px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { User } from '../../App';
import { mockMines, mockAlerts, mockReports, mockWorkers } from '../../data/mockData';
import { AlertTriangle, Activity, Users, FileText, TrendingUp, Shield, CheckCircle, XCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface MainDashboardProps {
  user: User;
}

export default function MainDashboard({ user }: MainDashboardProps) {
  const [selectedMineId, setSelectedMineId] = useState<string>(
    user.role === 'site_manager' && user.assignedMineId
      ? user.assignedMineId
      : mockMines[0].id
  );

  // Filter mines based on user role
  const availableMines = useMemo(() => {
    if (user.role === 'site_manager' && user.assignedMineId) {
      return mockMines.filter(m => m.id === user.assignedMineId);
    } else if (user.role === 'managing_director' && user.company) {
      return mockMines.filter(m => m.company === user.company);
    }
    return mockMines; // RMB Inspector sees all
  }, [user]);

  const selectedMine = availableMines.find(m => m.id === selectedMineId) || availableMines[0];
  const mineAlerts = mockAlerts.filter(a => a.mineId === selectedMineId);
  const unresolvedAlerts = mineAlerts.filter(a => !a.resolved);
  const mineReports = mockReports.filter(r => r.mineId === selectedMineId);
  const mineWorkers = mockWorkers.filter(w => w.mineId === selectedMineId);

  // Mock time series data for charts
  const timeSeriesData = [
    { time: '00:00', gas: 35, vibration: 2.1, temp: 24 },
    { time: '04:00', gas: 42, vibration: 2.8, temp: 26 },
    { time: '08:00', gas: 48, vibration: 3.5, temp: 28 },
    { time: '12:00', gas: 52, vibration: 4.2, temp: 30 },
    { time: '16:00', gas: 45, vibration: 3.8, temp: 29 },
    { time: '20:00', gas: 38, vibration: 2.9, temp: 27 },
  ];

  const riskDistribution = [
    { name: 'Low Risk', value: 12, color: '#10b981' },
    { name: 'Medium Risk', value: 5, color: '#f59e0b' },
    { name: 'High Risk', value: 2, color: '#ef4444' },
  ];

  const alertsByType = [
    { type: 'Gas', count: 4 },
    { type: 'Vibration', count: 3 },
    { type: 'Worker', count: 2 },
    { type: 'Equipment', count: 1 },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Mine Selection */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900 dark:text-slate-100">Dashboard Overview</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time mine safety monitoring</p>
        </div>

        {user.role !== 'site_manager' && (
          <div className="w-full md:w-auto">
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Select Mine</label>
            <select
              value={selectedMineId}
              onChange={(e) => setSelectedMineId(e.target.value)}
              className="w-full md:w-64 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
            >
              {availableMines.map((mine) => (
                <option key={mine.id} value={mine.id}>
                  {mine.name} - {mine.company}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* AI Risk Score */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${
              selectedMine.aiRiskScore > 70 ? 'bg-red-100 dark:bg-red-900/30' :
              selectedMine.aiRiskScore > 40 ? 'bg-yellow-100 dark:bg-yellow-900/30' :
              'bg-green-100 dark:bg-green-900/30'
            }`}>
              <Shield className={`w-6 h-6 ${
                selectedMine.aiRiskScore > 70 ? 'text-red-600 dark:text-red-400' :
                selectedMine.aiRiskScore > 40 ? 'text-yellow-600 dark:text-yellow-400' :
                'text-green-600 dark:text-green-400'
              }`} />
            </div>
            <span className={`text-2xl ${
              selectedMine.aiRiskScore > 70 ? 'text-red-600 dark:text-red-400' :
              selectedMine.aiRiskScore > 40 ? 'text-yellow-600 dark:text-yellow-400' :
              'text-green-600 dark:text-green-400'
            }`}>{selectedMine.aiRiskScore}%</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100 mb-1">AI Risk Score</h3>
          <p className="text-slate-600 dark:text-slate-400">
            {selectedMine.aiRiskScore > 70 ? 'High Risk' :
             selectedMine.aiRiskScore > 40 ? 'Medium Risk' :
             'Low Risk'}
          </p>
        </div>

        {/* Active Alerts */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-2xl text-slate-900 dark:text-slate-100">{unresolvedAlerts.length}</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100 mb-1">Active Alerts</h3>
          <p className="text-slate-600 dark:text-slate-400">Requires attention</p>
        </div>

        {/* Worker Count */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-2xl text-slate-900 dark:text-slate-100">{selectedMine.workers}</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100 mb-1">Workers Onsite</h3>
          <p className="text-slate-600 dark:text-slate-400">Currently active</p>
        </div>

        {/* Sensor Status */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${
              selectedMine.sensorStatus === 'online' ? 'bg-green-100 dark:bg-green-900/30' :
              selectedMine.sensorStatus === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
              'bg-red-100 dark:bg-red-900/30'
            }`}>
              <Activity className={`w-6 h-6 ${
                selectedMine.sensorStatus === 'online' ? 'text-green-600 dark:text-green-400' :
                selectedMine.sensorStatus === 'warning' ? 'text-yellow-600 dark:text-yellow-400' :
                'text-red-600 dark:text-red-400'
              }`} />
            </div>
            {selectedMine.sensorStatus === 'online' ? (
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            ) : (
              <XCircle className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
            )}
          </div>
          <h3 className="text-slate-900 dark:text-slate-100 mb-1">Sensor Status</h3>
          <p className="text-slate-600 dark:text-slate-400 capitalize">{selectedMine.sensorStatus}</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real-time Sensor Data */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">Real-time Sensor Readings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
              <XAxis dataKey="time" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(30, 41, 59, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Area type="monotone" dataKey="gas" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Area type="monotone" dataKey="vibration" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts by Type */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">Alerts by Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={alertsByType}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
              <XAxis dataKey="type" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(30, 41, 59, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Bar dataKey="count" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-900 dark:text-slate-100">Recent Alerts</h3>
            <span className="text-slate-600 dark:text-slate-400">{unresolvedAlerts.length} active</span>
          </div>
          <div className="space-y-3">
            {unresolvedAlerts.slice(0, 5).map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
              >
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  alert.severity === 'critical' ? 'bg-red-500' :
                  alert.severity === 'high' ? 'bg-orange-500' :
                  alert.severity === 'medium' ? 'bg-yellow-500' :
                  'bg-blue-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-slate-900 dark:text-slate-100">{alert.message}</p>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-900 dark:text-slate-100">Recent Reports</h3>
            <span className="text-slate-600 dark:text-slate-400">{mineReports.length} total</span>
          </div>
          <div className="space-y-3">
            {mineReports.slice(0, 5).map((report) => (
              <div
                key={report.id}
                className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
              >
                <FileText className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-slate-900 dark:text-slate-100">{report.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 rounded text-white text-xs ${
                      report.status === 'approved' ? 'bg-green-500' :
                      report.status === 'pending' ? 'bg-yellow-500' :
                      report.status === 'needs_info' ? 'bg-orange-500' :
                      'bg-red-500'
                    }`}>
                      {report.status.replace('_', ' ')}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {new Date(report.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-900 dark:text-slate-100 mb-2">AI Safety Predictions</h3>
            <p className="text-slate-700 dark:text-slate-300 mb-4">
              Based on current sensor data and historical patterns, our AI system predicts:
            </p>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                Gas levels will remain stable for the next 12 hours
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                Equipment #3 may require maintenance within 48 hours
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                Worker safety zones are properly maintained
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

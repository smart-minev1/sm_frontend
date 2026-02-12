import React, { useState, useMemo } from 'react';
import { User } from '../../App';
import { mockMines, mockAlerts, mockReports, mockWorkers } from '../../data/mockData';
import { AlertTriangle, Activity, Users, FileText, TrendingUp, Shield, CheckCircle, XCircle, ChevronRight, Zap } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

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

  // Mock time series data for charts
  const timeSeriesData = [
    { time: '00:00', gas: 35, vibration: 2.1, temp: 24 },
    { time: '04:00', gas: 42, vibration: 2.8, temp: 26 },
    { time: '08:00', gas: 48, vibration: 3.5, temp: 28 },
    { time: '12:00', gas: 52, vibration: 4.2, temp: 30 },
    { time: '16:00', gas: 45, vibration: 3.8, temp: 29 },
    { time: '20:00', gas: 38, vibration: 2.9, temp: 27 },
  ];

  const alertsByType = [
    { type: 'Gas', count: 4 },
    { type: 'Vibration', count: 3 },
    { type: 'Worker', count: 2 },
    { type: 'Equipment', count: 1 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header with Mine Selection */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <h1 className="text-2xl font-bold text-white tracking-tight">System Live Feed</h1>
          </div>
          <p className="text-white/40 text-sm">Monitoring <span className="text-primary font-medium">{selectedMine.name}</span> operations</p>
        </div>

        {user.role !== 'site_manager' && (
          <div className="flex items-center gap-4">
            <div className="relative group">
               <select
                value={selectedMineId}
                onChange={(e) => setSelectedMineId(e.target.value)}
                className="appearance-none w-full lg:w-72 px-5 py-3 bg-black/60 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary text-white cursor-pointer transition-all pr-10"
              >
                {availableMines.map((mine) => (
                  <option key={mine.id} value={mine.id} className="bg-[#0a0a0a]">
                    {mine.name} — {mine.company}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40 group-hover:text-primary transition-colors">
                <ChevronRight className="w-5 h-5 rotate-90" />
              </div>
            </div>
            <button className="hidden lg:flex p-3 bg-primary hover:bg-amber-400 text-black rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
               <Zap className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* AI Risk Score */}
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all group overflow-hidden relative">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 blur-2xl rounded-full" />
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <span className={`text-2xl font-bold tracking-tighter ${
              selectedMine.aiRiskScore > 70 ? 'text-red-500' :
              selectedMine.aiRiskScore > 40 ? 'text-primary' :
              'text-emerald-500'
            }`}>{selectedMine.aiRiskScore}%</span>
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Risk Index</p>
          <h3 className="text-white font-bold text-lg">AI Prediction</h3>
        </div>

        {/* Active Alerts */}
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all group">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-orange-500/10 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tighter">{unresolvedAlerts.length}</span>
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Open Issues</p>
          <h3 className="text-white font-bold text-lg">Active Alerts</h3>
        </div>

        {/* Worker Count */}
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all group">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tighter">{selectedMine.workers}</span>
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Active Staff</p>
          <h3 className="text-white font-bold text-lg">Workers Onsite</h3>
        </div>

        {/* Sensor Status */}
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-emerald-500/30 transition-all group">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <Activity className="w-6 h-6 text-emerald-500" />
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-bold uppercase">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {selectedMine.sensorStatus}
            </div>
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Hardware Status</p>
          <h3 className="text-white font-bold text-lg">Sensor Network</h3>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Sensor Data Chart */}
        <div className="lg:col-span-2 bg-white/5 rounded-2xl p-8 border border-white/10 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Atmospheric Analysis</h3>
              <p className="text-white/40 text-sm">Gas and Vibration levels (24h)</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-primary" />
                 <span className="text-xs text-white/60">Gas</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-emerald-500" />
                 <span className="text-xs text-white/60">Vibration</span>
               </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="colorGas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVib" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.05} vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#ffffff" 
                  opacity={0.3} 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#ffffff" 
                  opacity={0.3} 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0a0a0a',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                  }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="gas" 
                  stroke="#D4AF37" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorGas)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="vibration" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorVib)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Panel: Recent Reports */}
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Compliance Logs</h3>
            <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="space-y-4 flex-1">
            {mineReports.slice(0, 5).map((report) => (
              <div
                key={report.id}
                className="group p-4 bg-black/40 rounded-xl border border-white/5 hover:border-primary/20 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/10 transition-colors">
                    <FileText className="w-5 h-5 text-white/40 group-hover:text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate mb-1">{report.title}</p>
                    <div className="flex items-center justify-between">
                       <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${
                        report.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' :
                        report.status === 'pending' ? 'bg-primary/10 text-primary' :
                        'bg-red-500/10 text-red-500'
                      }`}>
                        {report.status}
                      </span>
                      <span className="text-[10px] text-white/30 font-medium">{new Date(report.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-primary/10 rounded-2xl border border-primary/20 relative overflow-hidden">
             <div className="relative z-10">
                <h4 className="text-primary font-bold mb-2">Generate Audit</h4>
                <p className="text-[11px] text-white/60 mb-4 leading-relaxed">Instantly compile all sensor data and incident logs into a certified RMB report.</p>
                <button className="w-full py-2 bg-primary text-black text-xs font-bold rounded-lg hover:bg-amber-400 transition-colors">
                  Create Report
                </button>
             </div>
             <Shield className="absolute -bottom-4 -right-4 w-20 h-20 text-primary/5 rotate-12" />
          </div>
        </div>
      </div>

      {/* Lower Section: Alerts and AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Live Alerts Stream */}
         <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Live Alerts Stream</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs text-white/40 font-bold uppercase tracking-widest">Real-time</span>
              </div>
            </div>
            <div className="space-y-4">
              {unresolvedAlerts.slice(0, 4).map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center gap-4 p-4 bg-black/40 rounded-xl border-l-4 border-l-red-500 border-white/5"
                >
                  <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                       <p className="text-sm font-bold text-white truncate">{alert.message}</p>
                       <span className="text-[10px] text-white/40 font-medium">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-[11px] text-white/40 font-medium">Critical Threshold Breached • ID: {alert.id.slice(0, 8)}</p>
                  </div>
                  <button className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              ))}
              {unresolvedAlerts.length === 0 && (
                <div className="py-12 text-center">
                  <CheckCircle className="w-12 h-12 text-emerald-500/20 mx-auto mb-4" />
                  <p className="text-white/40 font-medium">No critical alerts detected in the current stream.</p>
                </div>
              )}
            </div>
         </div>

         {/* AI Predictive Analytics */}
         <div className="bg-gradient-to-br from-primary/10 via-black to-black rounded-2xl p-8 border border-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl rounded-full" />
            <div className="relative z-10">
               <div className="flex items-center gap-3 mb-8">
                 <div className="p-3 bg-primary rounded-xl">
                   <TrendingUp className="w-6 h-6 text-black" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-white">AI Predictive Analysis</h3>
                   <p className="text-primary/60 text-sm font-medium">Confidence Level: 94.8%</p>
                 </div>
               </div>

               <div className="space-y-6">
                 {[
                   { label: 'Structural Integrity', value: 98, status: 'stable' },
                   { label: 'Gas Concentration Prediction', value: 92, status: 'nominal' },
                   { label: 'Equipment Health Score', value: 85, status: 'maintenance_due' }
                 ].map((stat, i) => (
                   <div key={i} className="space-y-2">
                     <div className="flex justify-between items-center text-sm">
                       <span className="text-white/70 font-medium">{stat.label}</span>
                       <span className="text-primary font-bold">{stat.value}%</span>
                     </div>
                     <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)] transition-all duration-1000"
                         style={{ width: `${stat.value}%` }}
                       />
                     </div>
                   </div>
                 ))}
               </div>

               <div className="mt-10 p-4 bg-white/5 rounded-xl border border-white/10 flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                  <p className="text-xs text-white/60 leading-relaxed italic">
                    "Predictive models suggest a 12% increase in vibration intensity near Sector 4 between 02:00 and 04:00 tomorrow. Recommend pre-emptive reinforcement checks."
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
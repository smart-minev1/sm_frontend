import React, { useState, useEffect } from 'react';
import { User } from '../../App';
import { useParams } from 'react-router-dom';
import { mockMines } from '../../data/mockData';
import { Activity, Gauge, Thermometer, Wind, TrendingUp, AlertTriangle, ChevronDown, Zap } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface LiveMonitoringProps {
  user: User;
}

export default function LiveMonitoring({ user }: LiveMonitoringProps) {
  const { mineId } = useParams();
  const [selectedMineId, setSelectedMineId] = useState(mineId || mockMines[0].id);
  const [timeRange, setTimeRange] = useState('24h');

  // Generate mock real-time data
  const [sensorData, setSensorData] = useState(generateMockTimeSeriesData());

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setSensorData(prev => {
        const newData = [...prev.slice(1)];
        const lastPoint = prev[prev.length - 1];
        newData.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          gas: Math.max(20, Math.min(80, lastPoint.gas + (Math.random() - 0.5) * 10)),
          vibration: Math.max(1, Math.min(8, lastPoint.vibration + (Math.random() - 0.5) * 0.5)),
          temperature: Math.max(20, Math.min(35, lastPoint.temperature + (Math.random() - 0.5) * 2)),
          humidity: Math.max(40, Math.min(80, lastPoint.humidity + (Math.random() - 0.5) * 5))
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  function generateMockTimeSeriesData() {
    const data = [];
    const now = new Date();
    for (let i = 20; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000);
      data.push({
        time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        gas: 40 + Math.random() * 20,
        vibration: 2 + Math.random() * 3,
        temperature: 25 + Math.random() * 5,
        humidity: 55 + Math.random() * 15
      });
    }
    return data;
  }

  const selectedMine = mockMines.find(m => m.id === selectedMineId) || mockMines[0];
  const latestData = sensorData[sensorData.length - 1];

  const sensorCards = [
    {
      name: 'Gas Level',
      value: latestData.gas.toFixed(1),
      unit: 'ppm',
      icon: Wind,
      threshold: { warning: 75, critical: 90 },
      color: 'primary'
    },
    {
      name: 'Vibration',
      value: latestData.vibration.toFixed(2),
      unit: 'mm/s',
      icon: Activity,
      threshold: { warning: 7, critical: 9 },
      color: 'emerald'
    },
    {
      name: 'Temperature',
      value: latestData.temperature.toFixed(1),
      unit: '°C',
      icon: Thermometer,
      threshold: { warning: 35, critical: 40 },
      color: 'orange'
    },
    {
      name: 'Humidity',
      value: latestData.humidity.toFixed(1),
      unit: '%',
      icon: Gauge,
      threshold: { warning: 70, critical: 80 },
      color: 'indigo'
    }
  ];

  function getStatus(value: number, threshold: { warning: number; critical: number }) {
    if (value >= threshold.critical) return 'critical';
    if (value >= threshold.warning) return 'warning';
    return 'normal';
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-5 h-5 text-primary" />
            <h1 className="text-2xl font-bold text-white tracking-tight">Precision Monitoring</h1>
          </div>
          <p className="text-white/40 text-sm">Real-time telemetry from <span className="text-primary font-medium">{selectedMine.name}</span></p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative">
            <select
              value={selectedMineId}
              onChange={(e) => setSelectedMineId(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 bg-black/60 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 text-white text-sm cursor-pointer"
            >
              {mockMines.map(mine => (
                <option key={mine.id} value={mine.id} className="bg-[#0a0a0a]">{mine.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 bg-black/60 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 text-white text-sm cursor-pointer"
            >
              <option value="1h" className="bg-[#0a0a0a]">Last Hour</option>
              <option value="24h" className="bg-[#0a0a0a]">Last 24 Hours</option>
              <option value="7d" className="bg-[#0a0a0a]">Last 7 Days</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
          </div>
          <button className="p-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-black border border-primary/20 rounded-xl transition-all">
             <Zap className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Real-time Sensor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sensorCards.map((sensor) => {
          const Icon = sensor.icon;
          const status = getStatus(parseFloat(sensor.value), sensor.threshold);
          
          return (
            <div
              key={sensor.name}
              className="bg-white/5 rounded-2xl p-6 border border-white/10 relative overflow-hidden group hover:border-primary/20 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-xl ${
                  status === 'critical' ? 'bg-red-500/10' :
                  status === 'warning' ? 'bg-amber-500/10' :
                  'bg-primary/10'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    status === 'critical' ? 'text-red-500' :
                    status === 'warning' ? 'text-amber-500' :
                    'text-primary'
                  }`} />
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-full">
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                    status === 'critical' ? 'bg-red-500' :
                    status === 'warning' ? 'bg-amber-500' :
                    'bg-primary'
                  }`}></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Live</span>
                </div>
              </div>
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">{sensor.name}</p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className={`text-3xl font-bold tracking-tighter ${
                  status === 'critical' ? 'text-red-500' :
                  status === 'warning' ? 'text-amber-500' :
                  'text-white'
                }`}>
                  {sensor.value}
                </span>
                <span className="text-white/30 font-medium">{sensor.unit}</span>
              </div>
              
              <div className="space-y-2 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold">
                  <span className="text-white/20">Threshold</span>
                  <span className="text-white/40">{sensor.threshold.warning}{sensor.unit}</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                   <div 
                    className={`h-full transition-all duration-1000 ${
                      status === 'critical' ? 'bg-red-500' :
                      status === 'warning' ? 'bg-amber-500' :
                      'bg-primary'
                    }`}
                    style={{ width: `${Math.min(100, (parseFloat(sensor.value) / sensor.threshold.critical) * 100)}%` }}
                   />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sensor Trends Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gas Levels Chart */}
        <div className="bg-white/5 rounded-2xl p-8 border border-white/10 shadow-xl">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Gas Concentration</h3>
              <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/20">
                ppm / time
              </div>
           </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sensorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.05} vertical={false} />
                <XAxis dataKey="time" stroke="#ffffff" opacity={0.3} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff" opacity={0.3} fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="gas" stroke="#D4AF37" strokeWidth={3} dot={{ r: 4, fill: '#D4AF37', strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vibration Chart */}
        <div className="bg-white/5 rounded-2xl p-8 border border-white/10 shadow-xl">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Vibration Intensity</h3>
              <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-500/20">
                mm/s / time
              </div>
           </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sensorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.05} vertical={false} />
                <XAxis dataKey="time" stroke="#ffffff" opacity={0.3} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff" opacity={0.3} fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="vibration" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature & Humidity Chart */}
        <div className="bg-white/5 rounded-2xl p-8 border border-white/10 lg:col-span-2 shadow-xl">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Atmospheric Stability</h3>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-orange-500" />
                   <span className="text-[10px] text-white/40 font-bold uppercase">Temperature</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full bg-indigo-500" />
                   <span className="text-[10px] text-white/40 font-bold uppercase">Humidity</span>
                 </div>
              </div>
           </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sensorData}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" opacity={0.05} vertical={false} />
                <XAxis dataKey="time" stroke="#ffffff" opacity={0.3} fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff" opacity={0.3} fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="temperature" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
                <Area type="monotone" dataKey="humidity" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorHum)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Insights & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-gradient-to-br from-primary/10 to-black rounded-2xl p-8 border border-primary/20 relative overflow-hidden">
            <div className="relative z-10">
               <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary rounded-lg">
                    <TrendingUp className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-white">AI Predictive Insights</h3>
               </div>
               <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { label: 'Air Quality', status: 'Optimal', desc: 'No hazardous anomalies detected in the last 60 minutes.' },
                    { label: 'Structural', status: 'Stable', desc: 'Vibration patterns within 1.2% of baseline variance.' },
                    { label: 'Thermal', status: 'Nominal', desc: 'Consistent cooling patterns across monitored zones.' }
                  ].map((insight, i) => (
                    <div key={i} className="p-4 bg-black/40 rounded-xl border border-white/5">
                       <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{insight.label}</p>
                       <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-emerald-500" />
                          {insight.status}
                       </h4>
                       <p className="text-[11px] text-white/40 leading-relaxed">{insight.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
            <Shield className="absolute -bottom-10 -right-10 w-48 h-48 text-primary/5 rotate-12" />
         </div>

         {/* Warning Summary */}
         <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex flex-col">
            <h3 className="text-xl font-bold text-white mb-6">Status Summary</h3>
            <div className="space-y-4 flex-1">
               {sensorCards.map((s, i) => {
                 const status = getStatus(parseFloat(s.value), s.threshold);
                 return (
                   <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-white/5">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${status === 'normal' ? 'bg-emerald-500' : status === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`} />
                        <span className="text-xs font-medium text-white/70">{s.name}</span>
                      </div>
                      <span className="text-xs font-bold text-white">{s.value}{s.unit}</span>
                   </div>
                 );
               })}
            </div>
            <div className="mt-8 pt-6 border-t border-white/5">
               <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-xl transition-all border border-white/10 uppercase tracking-widest">
                  Calibrate Sensors
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { User } from '../../App';
import { useParams } from 'react-router-dom';
import { mockMines, mockWorkers } from '../../data/mockData';
import { Users, MapPin, Clock, AlertCircle, CheckCircle, Wifi, WifiOff, ChevronDown, Zap, Shield } from 'lucide-react';

interface WorkerTrackingProps {
  user: User;
}

export default function WorkerTracking({ user }: WorkerTrackingProps) {
  const { mineId } = useParams();
  const [selectedMineId, setSelectedMineId] = useState(mineId || mockMines[0].id);
  const [selectedWorker, setSelectedWorker] = useState<string | null>(null);

  const selectedMine = mockMines.find(m => m.id === selectedMineId) || mockMines[0];
  const workers = mockWorkers.filter(w => w.mineId === selectedMineId);
  const safeWorkers = workers.filter(w => w.status === 'safe').length;
  const atRiskWorkers = workers.filter(w => w.status === 'at_risk').length;
  const offlineWorkers = workers.filter(w => w.status === 'offline').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-5 h-5 text-primary" />
            <h1 className="text-2xl font-bold text-white tracking-tight">Personnel Intelligence</h1>
          </div>
          <p className="text-white/40 text-sm">Active biosignals and location tracking for <span className="text-primary font-medium">{selectedMine.name}</span></p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <select
              value={selectedMineId}
              onChange={(e) => setSelectedMineId(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 bg-black/60 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 text-white text-sm cursor-pointer min-w-[200px]"
            >
              {mockMines.map(mine => (
                <option key={mine.id} value={mine.id} className="bg-[#0a0a0a]">{mine.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
          </div>
          <button className="p-3 bg-primary text-black rounded-xl hover:bg-amber-400 transition-all">
             <Zap className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <span className="text-2xl font-bold text-white">{workers.length}</span>
          </div>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Deployment</p>
          <h3 className="text-white font-bold">Total Staff</h3>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <CheckCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <span className="text-2xl font-bold text-emerald-500">{safeWorkers}</span>
          </div>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Biosignals</p>
          <h3 className="text-white font-bold">Safe Status</h3>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 border border-white/10 relative overflow-hidden">
          {atRiskWorkers > 0 && <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/10 blur-xl rounded-full" />}
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-500/10 rounded-xl">
              <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
            <span className="text-2xl font-bold text-red-500">{atRiskWorkers}</span>
          </div>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Anomalies</p>
          <h3 className="text-white font-bold">At Risk</h3>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/5 rounded-xl">
              <WifiOff className="w-6 h-6 text-white/20" />
            </div>
            <span className="text-2xl font-bold text-white/40">{offlineWorkers}</span>
          </div>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Connectivity</p>
          <h3 className="text-white font-bold">Offline</h3>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Worker List Panel */}
        <div className="lg:col-span-4 bg-white/5 rounded-3xl border border-white/10 p-6 flex flex-col h-[700px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Personnel Registry</h3>
            <button className="p-2 bg-white/5 rounded-lg text-white/40 hover:text-primary transition-colors">
               <Shield className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
            {workers.map((worker) => (
              <div
                key={worker.id}
                onClick={() => setSelectedWorker(worker.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                  selectedWorker === worker.id
                    ? 'bg-primary/5 border-primary shadow-[0_0_20px_rgba(212,175,55,0.05)]'
                    : 'bg-black/40 border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between relative z-10">
                  <div className="min-w-0 flex-1">
                    <h4 className={`font-bold text-sm truncate ${selectedWorker === worker.id ? 'text-primary' : 'text-white'}`}>{worker.name}</h4>
                    <p className="text-white/30 text-[10px] uppercase font-bold tracking-widest mt-0.5">{worker.position}</p>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${
                    worker.status === 'safe' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
                    worker.status === 'at_risk' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)] animate-pulse' : 
                    'bg-white/10'
                  }`} />
                </div>
                
                <div className="flex items-center justify-between mt-5 text-[10px] font-bold uppercase tracking-widest text-white/40">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-primary/40" />
                    <span>{worker.location.zone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-white/10" />
                    <span>{new Date(worker.lastSeen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tactical Map Display */}
        <div className="lg:col-span-8 bg-white/5 rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative h-[700px]">
          {/* Synthetic Floor Plan Background */}
          <div className="absolute inset-0 bg-[#050505]">
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
             
             {/* Schematic Lines */}
             <div className="absolute top-1/2 left-0 w-full h-px bg-white/5" />
             <div className="absolute top-0 left-1/2 w-px h-full bg-white/5" />
          </div>

          <div className="relative h-full w-full p-8 flex items-center justify-center">
             <div className="relative w-full h-full border border-white/10 rounded-2xl bg-black/40 backdrop-blur-sm overflow-hidden">
                {/* Section Indicators */}
                <div className="absolute top-6 left-6 px-4 py-2 border border-white/10 rounded-xl bg-black/60">
                   <p className="text-[10px] font-bold uppercase tracking-tighter text-white/30">Sector</p>
                   <p className="text-sm font-bold text-white">Alpha-14</p>
                </div>
                <div className="absolute bottom-6 right-6 px-4 py-2 border border-white/10 rounded-xl bg-black/60 text-right">
                   <p className="text-[10px] font-bold uppercase tracking-tighter text-white/30">Elevation</p>
                   <p className="text-sm font-bold text-white">-124m</p>
                </div>

                {/* Worker markers */}
                {workers.map((worker) => (
                  <div
                    key={worker.id}
                    className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300 z-20 group ${
                      worker.status === 'safe'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                        : worker.status === 'at_risk'
                        ? 'bg-red-500/20 border-red-500 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] animate-pulse'
                        : 'bg-white/5 border-white/20 text-white/40'
                    } ${selectedWorker === worker.id ? 'scale-125 z-30' : ''}`}
                    style={{
                      left: `${(worker.location.x / 300) * 100}%`,
                      top: `${(worker.location.y / 250) * 100}%`,
                    }}
                    onClick={() => setSelectedWorker(worker.id)}
                  >
                    <Users className="w-5 h-5" />
                    
                    {/* Pulsing indicator for active selection */}
                    {selectedWorker === worker.id && (
                       <div className="absolute -inset-2 border border-primary/50 rounded-full animate-ping" />
                    )}

                    {/* Tactical Tooltip */}
                    {selectedWorker === worker.id && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 w-56 bg-black border border-white/10 rounded-2xl shadow-2xl p-5 z-40 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2">
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-black border-r border-b border-white/10 rotate-45" />
                        <h4 className="text-white font-bold text-sm mb-1">{worker.name}</h4>
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-4 pb-4 border-b border-white/5">{worker.position}</p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-white/30 font-bold uppercase tracking-widest">Zone</span>
                            <span className="text-white font-bold">{worker.location.zone}</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-white/30 font-bold uppercase tracking-widest">Signal</span>
                            <span className={`font-bold ${worker.status === 'safe' ? 'text-emerald-500' : 'text-red-500'}`}>
                              {worker.status === 'safe' ? 'Nominal' : 'Alert'}
                            </span>
                          </div>
                          <button className="w-full mt-2 py-2 bg-primary text-black font-bold text-[10px] uppercase tracking-widest rounded-lg hover:bg-amber-400 transition-all">
                             Open Comms
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Tactical Overlays */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                   <div className="absolute top-0 left-0 w-1/3 h-1/3 border-r border-b border-emerald-500/30 bg-emerald-500/5" />
                   <div className="absolute bottom-0 right-0 w-1/2 h-1/2 border-l border-t border-red-500/30 bg-red-500/5" />
                </div>
             </div>
          </div>
          
          {/* Tactical Legend */}
          <div className="absolute top-12 right-12 flex flex-col gap-4 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
             {[
               { color: 'bg-emerald-500', label: 'Authorized' },
               { color: 'bg-red-500', label: 'Critical' },
               { color: 'bg-white/20', label: 'Signal Lost' }
             ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                   <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                   <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">{item.label}</span>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* Critical Alert Banner */}
      {atRiskWorkers > 0 && (
        <div className="bg-red-500/10 border-2 border-red-500/30 rounded-3xl p-8 relative overflow-hidden animate-pulse">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex items-start gap-5">
              <div className="p-4 bg-red-500 rounded-2xl shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white tracking-tight mb-1 uppercase">Personnel Emergency Active</h3>
                <p className="text-red-500 font-bold uppercase tracking-widest text-sm">{atRiskWorkers} anomalous biosignals detected in restricted sectors.</p>
              </div>
            </div>
            <div className="flex gap-4">
               <button className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-black rounded-2xl uppercase tracking-widest text-sm shadow-xl transition-all">
                  Initiate Rescue
               </button>
               <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl uppercase tracking-widest text-sm transition-all">
                  Broadcast Alert
               </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-full bg-red-500/5 -skew-x-12" />
        </div>
      )}
    </div>
  );
}
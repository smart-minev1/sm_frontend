import React, { useState } from 'react';
import { User } from '../../App';
import { mockMines } from '../../data/mockData';
import { MapPin, Filter, Building2, AlertCircle, Users, Activity, ChevronRight, Globe, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface MineLocationMapProps {
  user: User;
}

export default function MineLocationMap({ user }: MineLocationMapProps) {
  const navigate = useNavigate();
  const [selectedCompany, setSelectedCompany] = useState<string>('all');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState<string>('all');
  const [hoveredMine, setHoveredMine] = useState<string | null>(null);

  const companies = Array.from(new Set(mockMines.map(m => m.company)));

  const filteredMines = mockMines.filter(mine => {
    const companyMatch = selectedCompany === 'all' || mine.company === selectedCompany;
    const riskMatch = selectedRiskLevel === 'all' || mine.riskLevel === selectedRiskLevel;
    return companyMatch && riskMatch;
  });

  const handleMineClick = (mineId: string) => {
    navigate(`/monitoring/${mineId}`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Globe className="w-5 h-5 text-primary" />
            <h1 className="text-2xl font-bold text-white tracking-tight">Geospatial Intelligence</h1>
          </div>
          <p className="text-white/40 text-sm">Rwanda National Mining Map — Live Operations Tracking</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-xl">
              <p className="text-primary text-[10px] font-bold uppercase tracking-widest">Active Assets</p>
              <p className="text-white font-bold text-lg">{filteredMines.length}</p>
           </div>
           <button className="p-3 bg-primary text-black rounded-xl hover:bg-amber-400 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              <Zap className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Filters Overlay */}
      <div className="bg-white/5 rounded-2xl p-6 border border-white/10 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Company Entity</label>
            <div className="relative">
               <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="appearance-none w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 text-white cursor-pointer transition-all"
              >
                <option value="all" className="bg-[#0a0a0a]">All Enterprises</option>
                {companies.map(company => (
                  <option key={company} value={company} className="bg-[#0a0a0a]">{company}</option>
                ))}
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Risk Classification</label>
            <div className="relative">
              <select
                value={selectedRiskLevel}
                onChange={(e) => setSelectedRiskLevel(e.target.value)}
                className="appearance-none w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary/50 text-white cursor-pointer transition-all"
              >
                <option value="all" className="bg-[#0a0a0a]">All Risk Profiles</option>
                <option value="low" className="bg-[#0a0a0a]">Low Risk</option>
                <option value="medium" className="bg-[#0a0a0a]">Medium Risk</option>
                <option value="high" className="bg-[#0a0a0a]">High Risk</option>
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90 pointer-events-none" />
            </div>
          </div>
          <div className="flex items-end">
             <button className="w-full py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group">
                <Filter className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                Apply Parameters
             </button>
          </div>
        </div>
      </div>

      {/* Map Visualization Container */}
      <div className="bg-white/5 rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative h-[600px]">
        {/* Synthetic Map Background */}
        <div className="absolute inset-0 bg-[#050505]">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
           
           {/* Grid Pattern */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="relative h-full w-full flex items-center justify-center">
          <div className="relative w-full h-full max-w-4xl">
            {/* Synthetic Rwanda Shape Placeholder */}
            <div className="absolute inset-10 border border-white/5 rounded-full blur-3xl bg-primary/5" />
            
            {/* Mine markers */}
            {filteredMines.map((mine, index) => {
              // Synthetic positioning
              const positionX = 25 + (index * 13 % 60);
              const positionY = 25 + (index * 17 % 50);
              
              const isHighRisk = mine.riskLevel === 'high';
              const isMedRisk = mine.riskLevel === 'medium';
              
              return (
                <div
                  key={mine.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                  style={{ left: `${positionX}%`, top: `${positionY}%` }}
                  onClick={() => handleMineClick(mine.id)}
                  onMouseEnter={() => setHoveredMine(mine.id)}
                  onMouseLeave={() => setHoveredMine(null)}
                >
                  <div className="relative flex items-center justify-center">
                    {/* Ring Pulse */}
                    <div className={`absolute w-12 h-12 rounded-full animate-ping opacity-20 ${
                      isHighRisk ? 'bg-red-500' : isMedRisk ? 'bg-amber-500' : 'bg-primary'
                    }`} />
                    
                    {/* Pin marker */}
                    <div className={`relative transition-transform duration-300 group-hover:scale-125 ${
                      isHighRisk ? 'text-red-500' : isMedRisk ? 'text-amber-500' : 'text-primary'
                    }`}>
                      <MapPin className="w-10 h-10 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]" fill="currentColor" fillOpacity={0.2} />
                      <div className={`absolute top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-black ${
                        isHighRisk ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]' : 
                        isMedRisk ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]' : 
                        'bg-primary shadow-[0_0_15px_rgba(212,175,55,0.8)]'
                      }`} />
                    </div>
                    
                    {/* Label Tag */}
                    <div className="absolute top-12 whitespace-nowrap px-2 py-1 bg-black/80 border border-white/10 rounded-md backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                       <span className="text-[10px] font-bold text-white">{mine.name}</span>
                    </div>
                  </div>

                  {/* High-fidelity Hover Tooltip */}
                  {hoveredMine === mine.id && (
                    <div className="absolute bottom-[110%] left-1/2 -translate-x-1/2 mb-4 w-72 bg-black border border-primary/30 rounded-2xl shadow-2xl p-6 z-50 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200">
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-black border-r border-b border-primary/30 rotate-45" />
                      
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-white font-bold text-lg leading-tight">{mine.name}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          isHighRisk ? 'bg-red-500/10 text-red-500' : isMedRisk ? 'bg-amber-500/10 text-amber-500' : 'bg-primary/10 text-primary'
                        }`}>
                          {mine.riskLevel} Risk
                        </span>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between text-xs">
                           <span className="text-white/40 flex items-center gap-2"><Building2 className="w-3.5 h-3.5" /> Company</span>
                           <span className="text-white font-medium">{mine.company}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                           <span className="text-white/40 flex items-center gap-2"><Users className="w-3.5 h-3.5" /> Personnel</span>
                           <span className="text-white font-medium">{mine.workers} Onsite</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                           <span className="text-white/40 flex items-center gap-2"><Activity className="w-3.5 h-3.5" /> AI Risk Index</span>
                           <span className={`font-bold ${isHighRisk ? 'text-red-500' : isMedRisk ? 'text-amber-500' : 'text-primary'}`}>{mine.aiRiskScore}%</span>
                        </div>
                      </div>

                      <button className="w-full py-2.5 bg-primary text-black font-bold text-xs rounded-xl hover:bg-amber-400 transition-all flex items-center justify-center gap-2">
                        Intercept Data Feed <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Map Legend Overlay */}
        <div className="absolute bottom-6 right-6 p-5 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-30">
           <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">Risk Legend</h4>
           <div className="space-y-4">
              {[
                { label: 'High Alert', color: 'bg-red-500', desc: 'Critical anomalies' },
                { label: 'Elevated', color: 'bg-amber-500', desc: 'Moderate variation' },
                { label: 'Standard', color: 'bg-primary', desc: 'Nominal baseline' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                   <div className={`w-3 h-3 rounded-full ${item.color} shadow-[0_0_10px_rgba(212,175,55,0.3)]`} />
                   <div>
                      <p className="text-[11px] font-bold text-white">{item.label}</p>
                      <p className="text-[9px] text-white/30 font-medium">{item.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Grid view of all assets */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Registered Assets</h3>
            <button className="text-primary text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-1">
               Export Global Manifest <ChevronRight className="w-3 h-3" />
            </button>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
           {filteredMines.map((mine) => (
             <div
               key={mine.id}
               onClick={() => handleMineClick(mine.id)}
               className="group bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-primary/20 cursor-pointer transition-all hover:shadow-2xl relative overflow-hidden"
             >
               <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:opacity-10 transition-opacity">
                  <MapPin className="w-20 h-20 text-white" />
               </div>
               <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className={`w-2 h-2 rounded-full ${
                    mine.riskLevel === 'high' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' :
                    mine.riskLevel === 'medium' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' :
                    'bg-primary shadow-[0_0_8px_rgba(212,175,55,0.5)]'
                  }`} />
                  <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{mine.id.split('-')[0]}</span>
               </div>
               <h4 className="text-white font-bold group-hover:text-primary transition-colors mb-1">{mine.name}</h4>
               <p className="text-white/40 text-[11px] mb-4 font-medium">{mine.company}</p>
               
               <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/5 relative z-10">
                  <div className="flex flex-col">
                     <span className="text-[9px] text-white/20 font-bold uppercase tracking-tighter">AI Risk</span>
                     <span className={`text-xs font-bold ${mine.aiRiskScore > 70 ? 'text-red-500' : mine.aiRiskScore > 40 ? 'text-amber-500' : 'text-primary'}`}>{mine.aiRiskScore}%</span>
                  </div>
                  <div className="flex flex-col text-right">
                     <span className="text-[9px] text-white/20 font-bold uppercase tracking-tighter">Alerts</span>
                     <span className="text-xs font-bold text-white">{mine.activeAlerts}</span>
                  </div>
               </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
}
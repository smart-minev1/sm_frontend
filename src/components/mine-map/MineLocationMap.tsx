import React, { useState } from 'react';
import { User } from '../../App';
import { mockMines } from '../../data/mockData';
import { MapPin, Filter, Building2, AlertCircle, Users, Activity } from 'lucide-react';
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
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-slate-900 dark:text-slate-100">Mine Location Map</h1>
        <p className="text-slate-600 dark:text-slate-400">Interactive map of all mining operations in Rwanda</p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <h3 className="text-slate-900 dark:text-slate-100">Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Company</label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
            >
              <option value="all">All Companies</option>
              {companies.map(company => (
                <option key={company} value={company}>{company}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Risk Level</label>
            <select
              value={selectedRiskLevel}
              onChange={(e) => setSelectedRiskLevel(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
            >
              <option value="all">All Risk Levels</option>
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
            </select>
          </div>
          <div className="flex items-end">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-4 py-2 w-full">
              <p className="text-blue-900 dark:text-blue-100">
                Showing <strong>{filteredMines.length}</strong> of {mockMines.length} mines
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Visualization */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800" style={{ height: '500px' }}>
          {/* Rwanda Map Outline (Simplified) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full max-w-2xl max-h-96 mx-auto">
              {/* Map background */}
              <div className="absolute inset-0 bg-slate-300 dark:bg-slate-600 opacity-20 rounded-lg"></div>
              
              {/* Mine markers */}
              {filteredMines.map((mine, index) => {
                const positionX = 20 + (index % 3) * 30;
                const positionY = 20 + Math.floor(index / 3) * 30;
                
                return (
                  <div
                    key={mine.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-110"
                    style={{ left: `${positionX}%`, top: `${positionY}%` }}
                    onClick={() => handleMineClick(mine.id)}
                    onMouseEnter={() => setHoveredMine(mine.id)}
                    onMouseLeave={() => setHoveredMine(null)}
                  >
                    {/* Pin marker */}
                    <div className={`relative ${
                      mine.riskLevel === 'high' ? 'text-red-500' :
                      mine.riskLevel === 'medium' ? 'text-yellow-500' :
                      'text-green-500'
                    }`}>
                      <MapPin className="w-8 h-8 drop-shadow-lg" fill="currentColor" />
                      <div className={`absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full ${
                        mine.riskLevel === 'high' ? 'bg-red-600' :
                        mine.riskLevel === 'medium' ? 'bg-yellow-600' :
                        'bg-green-600'
                      } animate-pulse`}></div>
                    </div>

                    {/* Hover tooltip */}
                    {hoveredMine === mine.id && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 p-4 z-10">
                        <h4 className="text-slate-900 dark:text-slate-100 mb-2">{mine.name}</h4>
                        <div className="space-y-2 text-slate-600 dark:text-slate-400">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4" />
                            <span>{mine.company}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{mine.location.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>{mine.workers} workers</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" />
                            <span>{mine.activeAlerts} active alerts</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4" />
                            <span>AI Risk: {mine.aiRiskScore}%</span>
                          </div>
                        </div>
                        <div className={`mt-3 px-3 py-1 rounded text-center text-white ${
                          mine.riskLevel === 'high' ? 'bg-red-500' :
                          mine.riskLevel === 'medium' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}>
                          {mine.riskLevel.toUpperCase()} RISK
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mine List */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-slate-900 dark:text-slate-100 mb-4">All Mines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMines.map((mine) => (
            <div
              key={mine.id}
              onClick={() => handleMineClick(mine.id)}
              className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-400 cursor-pointer transition-all hover:shadow-lg"
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-slate-900 dark:text-slate-100">{mine.name}</h4>
                <div className={`w-3 h-3 rounded-full ${
                  mine.riskLevel === 'high' ? 'bg-red-500' :
                  mine.riskLevel === 'medium' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}></div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-3">{mine.company}</p>
              <div className="space-y-2 text-slate-700 dark:text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Workers:</span>
                  <strong>{mine.workers}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Alerts:</span>
                  <strong className="text-orange-600 dark:text-orange-400">{mine.activeAlerts}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>AI Risk:</span>
                  <strong className={
                    mine.aiRiskScore > 70 ? 'text-red-600 dark:text-red-400' :
                    mine.aiRiskScore > 40 ? 'text-yellow-600 dark:text-yellow-400' :
                    'text-green-600 dark:text-green-400'
                  }>{mine.aiRiskScore}%</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-slate-900 dark:text-slate-100 mb-4">Map Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-green-500 rounded-full"></div>
            <div>
              <p className="text-slate-900 dark:text-slate-100">Low Risk</p>
              <p className="text-slate-600 dark:text-slate-400">AI Score: 0-40%</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
            <div>
              <p className="text-slate-900 dark:text-slate-100">Medium Risk</p>
              <p className="text-slate-600 dark:text-slate-400">AI Score: 41-70%</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-red-500 rounded-full"></div>
            <div>
              <p className="text-slate-900 dark:text-slate-100">High Risk</p>
              <p className="text-slate-600 dark:text-slate-400">AI Score: 71-100%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

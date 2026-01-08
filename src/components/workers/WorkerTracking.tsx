import React, { useState } from 'react';
import { User } from '../../App';
import { useParams } from 'react-router-dom';
import { mockMines, mockWorkers } from '../../data/mockData';
import { Users, MapPin, Clock, AlertCircle, CheckCircle, Wifi, WifiOff } from 'lucide-react';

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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900 dark:text-slate-100">Worker Tracking & Safety</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time worker location and safety status</p>
        </div>
        <select
          value={selectedMineId}
          onChange={(e) => setSelectedMineId(e.target.value)}
          className="w-full md:w-64 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
        >
          {mockMines.map(mine => (
            <option key={mine.id} value={mine.id}>{mine.name}</option>
          ))}
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-2xl text-slate-900 dark:text-slate-100">{workers.length}</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100">Total Workers</h3>
          <p className="text-slate-600 dark:text-slate-400">Currently tracked</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-2xl text-green-600 dark:text-green-400">{safeWorkers}</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100">Safe</h3>
          <p className="text-slate-600 dark:text-slate-400">In safe zones</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-2xl text-orange-600 dark:text-orange-400">{atRiskWorkers}</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100">At Risk</h3>
          <p className="text-slate-600 dark:text-slate-400">Requires attention</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
              <WifiOff className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            </div>
            <span className="text-2xl text-slate-600 dark:text-slate-400">{offlineWorkers}</span>
          </div>
          <h3 className="text-slate-900 dark:text-slate-100">Offline</h3>
          <p className="text-slate-600 dark:text-slate-400">No signal</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Worker List */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">All Workers</h3>
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {workers.map((worker) => (
              <div
                key={worker.id}
                onClick={() => setSelectedWorker(worker.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedWorker === worker.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                    : 'border-slate-200 dark:border-slate-700 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="text-slate-900 dark:text-slate-100">{worker.name}</h4>
                    <p className="text-slate-600 dark:text-slate-400">{worker.position}</p>
                  </div>
                  {worker.status === 'safe' ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : worker.status === 'at_risk' ? (
                    <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  ) : (
                    <WifiOff className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span>{worker.location.zone}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mt-1">
                  <Clock className="w-4 h-4" />
                  <span>{new Date(worker.lastSeen).toLocaleTimeString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map View */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">Worker Locations</h3>
          
          {/* Mine Layout Visualization */}
          <div className="relative bg-slate-100 dark:bg-slate-700 rounded-lg p-8" style={{ height: '500px' }}>
            {/* Zone labels */}
            <div className="absolute top-4 left-4 bg-white dark:bg-slate-800 px-3 py-1 rounded shadow-sm">
              <p className="text-slate-900 dark:text-slate-100">Section A</p>
            </div>
            <div className="absolute top-4 right-4 bg-white dark:bg-slate-800 px-3 py-1 rounded shadow-sm">
              <p className="text-slate-900 dark:text-slate-100">Section B</p>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 px-3 py-1 rounded shadow-sm">
              <p className="text-slate-900 dark:text-slate-100">Main Entrance</p>
            </div>

            {/* Worker markers */}
            {workers.map((worker) => (
              <div
                key={worker.id}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all hover:scale-110 ${
                  worker.status === 'safe'
                    ? 'bg-green-500 border-green-600'
                    : worker.status === 'at_risk'
                    ? 'bg-orange-500 border-orange-600 animate-pulse'
                    : 'bg-slate-400 border-slate-500'
                } ${selectedWorker === worker.id ? 'ring-4 ring-blue-500 scale-110' : ''}`}
                style={{
                  left: `${(worker.location.x / 300) * 100}%`,
                  top: `${(worker.location.y / 250) * 100}%`,
                }}
                onClick={() => setSelectedWorker(worker.id)}
                title={worker.name}
              >
                <Users className="w-6 h-6 text-white" />
                
                {/* Tooltip on hover */}
                {selectedWorker === worker.id && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 p-3 z-10">
                    <h4 className="text-slate-900 dark:text-slate-100 mb-1">{worker.name}</h4>
                    <p className="text-slate-600 dark:text-slate-400 mb-2">{worker.position}</p>
                    <div className="space-y-1 text-slate-700 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>{worker.location.zone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(worker.lastSeen).toLocaleTimeString()}</span>
                      </div>
                      <div className={`flex items-center gap-2 ${
                        worker.status === 'safe' ? 'text-green-600 dark:text-green-400' :
                        worker.status === 'at_risk' ? 'text-orange-600 dark:text-orange-400' :
                        'text-slate-500'
                      }`}>
                        {worker.status === 'safe' ? <CheckCircle className="w-3 h-3" /> :
                         worker.status === 'at_risk' ? <AlertCircle className="w-3 h-3" /> :
                         <WifiOff className="w-3 h-3" />}
                        <span className="capitalize">{worker.status.replace('_', ' ')}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Safety zones overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-green-500 opacity-10 rounded-tl-lg"></div>
              <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-green-500 opacity-10 rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-yellow-500 opacity-10 rounded-b-lg"></div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-slate-700 dark:text-slate-300">Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <span className="text-slate-700 dark:text-slate-300">At Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-400 rounded-full"></div>
              <span className="text-slate-700 dark:text-slate-300">Offline</span>
            </div>
          </div>
        </div>
      </div>

      {/* At Risk Workers Alert */}
      {atRiskWorkers > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-orange-900 dark:text-orange-100 mb-2">Workers Requiring Attention</h3>
              <ul className="space-y-2">
                {workers
                  .filter(w => w.status === 'at_risk')
                  .map(worker => (
                    <li key={worker.id} className="text-orange-800 dark:text-orange-200">
                      <strong>{worker.name}</strong> - {worker.location.zone} - Last seen: {new Date(worker.lastSeen).toLocaleTimeString()}
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

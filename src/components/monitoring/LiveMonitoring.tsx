import React, { useState, useEffect } from 'react';
import { User } from '../../App';
import { useParams } from 'react-router-dom';
import { mockMines, mockSensors } from '../../data/mockData';
import { Activity, Gauge, Thermometer, Wind, TrendingUp, AlertTriangle } from 'lucide-react';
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
          time: new Date().toLocaleTimeString(),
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
        time: time.toLocaleTimeString(),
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
      color: 'blue'
    },
    {
      name: 'Vibration',
      value: latestData.vibration.toFixed(2),
      unit: 'mm/s',
      icon: Activity,
      threshold: { warning: 7, critical: 9 },
      color: 'green'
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
      color: 'purple'
    }
  ];

  function getStatus(value: number, threshold: { warning: number; critical: number }) {
    if (value >= threshold.critical) return 'critical';
    if (value >= threshold.warning) return 'warning';
    return 'normal';
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900 dark:text-slate-100">Live Mine Monitoring</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time sensor data and analytics</p>
        </div>
        <div className="flex gap-3">
          <select
            value={selectedMineId}
            onChange={(e) => setSelectedMineId(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
          >
            {mockMines.map(mine => (
              <option key={mine.id} value={mine.id}>{mine.name}</option>
            ))}
          </select>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
          </select>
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
              className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${
                  status === 'critical' ? 'bg-red-100 dark:bg-red-900/30' :
                  status === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                  'bg-green-100 dark:bg-green-900/30'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    status === 'critical' ? 'text-red-600 dark:text-red-400' :
                    status === 'warning' ? 'text-yellow-600 dark:text-yellow-400' :
                    'text-green-600 dark:text-green-400'
                  }`} />
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${
                    status === 'critical' ? 'bg-red-500' :
                    status === 'warning' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}></div>
                  <span className="text-slate-500 dark:text-slate-400">Live</span>
                </div>
              </div>
              <h3 className="text-slate-900 dark:text-slate-100 mb-1">{sensor.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl ${
                  status === 'critical' ? 'text-red-600 dark:text-red-400' :
                  status === 'warning' ? 'text-yellow-600 dark:text-yellow-400' :
                  'text-slate-900 dark:text-slate-100'
                }`}>
                  {sensor.value}
                </span>
                <span className="text-slate-600 dark:text-slate-400">{sensor.unit}</span>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <span>Warning:</span>
                  <span>{sensor.threshold.warning}{sensor.unit}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 mt-1">
                  <span>Critical:</span>
                  <span>{sensor.threshold.critical}{sensor.unit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sensor Trends Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gas Levels Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">Gas Levels Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sensorData}>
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
              <Line type="monotone" dataKey="gas" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Vibration Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">Vibration Levels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sensorData}>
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
              <Line type="monotone" dataKey="vibration" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Temperature & Humidity Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 lg:col-span-2">
          <h3 className="text-slate-900 dark:text-slate-100 mb-4">Temperature & Humidity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={sensorData}>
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
              <Legend />
              <Area type="monotone" dataKey="temperature" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
              <Area type="monotone" dataKey="humidity" stackId="2" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-900 dark:text-slate-100 mb-2">AI Predictive Analytics</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <p className="text-slate-700 dark:text-slate-300">
                  Gas levels predicted to remain stable for the next 6 hours
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2"></div>
                <p className="text-slate-700 dark:text-slate-300">
                  Slight increase in vibration expected during shift change (14:00-15:00)
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                <p className="text-slate-700 dark:text-slate-300">
                  Temperature and humidity within optimal range
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Warnings */}
      {sensorCards.some(s => getStatus(parseFloat(s.value), s.threshold) !== 'normal') && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-yellow-900 dark:text-yellow-100 mb-2">Active Warnings</h3>
              <ul className="space-y-1 text-yellow-800 dark:text-yellow-200">
                {sensorCards
                  .filter(s => getStatus(parseFloat(s.value), s.threshold) !== 'normal')
                  .map(s => (
                    <li key={s.name}>
                      {s.name}: {s.value}{s.unit} - {getStatus(parseFloat(s.value), s.threshold).toUpperCase()}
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

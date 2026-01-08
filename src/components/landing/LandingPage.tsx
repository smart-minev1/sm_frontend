import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mountain, Shield, Activity, Users, TrendingUp, MapPin, ArrowRight, CheckCircle, Pickaxe, HardHat, Radio, AlertTriangle } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Activity,
      title: 'Real-Time Monitoring',
      description: 'Track mine operations, worker safety, and equipment status in real-time with live dashboards.'
    },
    {
      icon: MapPin,
      title: 'Mine Location Tracking',
      description: 'Visualize all your mining sites on interactive maps with detailed operational insights.'
    },
    {
      icon: Users,
      title: 'Worker Safety',
      description: 'Monitor worker locations, safety compliance, and emergency alerts across all sites.'
    },
    {
      icon: Shield,
      title: 'Compliance Management',
      description: 'Ensure regulatory compliance with automated reporting and RMB inspector feedback.'
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Reports',
      description: 'Generate comprehensive reports on operations, safety incidents, and productivity metrics.'
    },
    {
      icon: Radio,
      title: 'Sensor Integration',
      description: 'Connect with IoT sensors for gas detection, temperature monitoring, and environmental tracking.'
    }
  ];

  const stats = [
    { value: '24/7', label: 'Monitoring' },
    { value: '100%', label: 'Safety Focus' },
    { value: 'Real-Time', label: 'Alerts' },
    { value: 'Multi-Site', label: 'Support' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-700 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Mountain className="w-8 h-8 text-orange-500" />
                <Pickaxe className="w-4 h-4 text-yellow-400 absolute -bottom-1 -right-1" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">SmartMine</span>
                <span className="text-xs text-slate-400 block -mt-1">Monitoring System</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-slate-300 hover:text-white transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="relative p-6 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-3xl border border-orange-500/30">
                <HardHat className="w-20 h-20 text-orange-400" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-pulse" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Smart Mining Operations
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400 mt-2">
                Monitored in Real-Time
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
              Comprehensive monitoring and management system for mining operations. 
              Track workers, monitor safety sensors, ensure compliance, and manage multiple mine sites from one powerful dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-lg transition-all flex items-center justify-center gap-2 text-lg font-semibold shadow-lg shadow-orange-500/30"
              >
                Start Monitoring
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-600 text-lg font-semibold"
              >
                Sign In
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-orange-400 mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
              Complete Mining Management Solution
            </h2>
            <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
              Everything you need to monitor, manage, and optimize your mining operations in one integrated platform.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-orange-500/50 transition-all hover:shadow-lg hover:shadow-orange-500/10"
                  >
                    <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Role-Based Access */}
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
              Built for Every Role
            </h2>
            <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
              Tailored dashboards and permissions for different roles in your mining operations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-900/50 border border-purple-500/30 rounded-xl p-6">
                <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Admin</h3>
                <ul className="text-slate-400 space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>Full system access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>User management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>All mines access</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/50 border border-blue-500/30 rounded-xl p-6">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                  <AlertTriangle className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">RMB Inspector</h3>
                <ul className="text-slate-400 space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>Cross-company access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>View all users</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>Compliance reports</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/50 border border-green-500/30 rounded-xl p-6">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Managing Director</h3>
                <ul className="text-slate-400 space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Company mines access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Approve reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Analytics dashboard</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-900/50 border border-orange-500/30 rounded-xl p-6">
                <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4">
                  <HardHat className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Site Manager</h3>
                <ul className="text-slate-400 space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                    <span>Single mine access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                    <span>Create reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                    <span>Monitor workers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="bg-gradient-to-r from-orange-600/20 to-yellow-600/20 border border-orange-500/30 rounded-2xl p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Mining Operations?
              </h2>
              <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                Join mining companies already using SmartMine to improve safety, efficiency, and compliance.
              </p>
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-lg transition-all flex items-center justify-center gap-2 text-lg font-semibold shadow-lg shadow-orange-500/30 mx-auto"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Mountain className="w-6 h-6 text-orange-500" />
              <span className="text-slate-400">© 2026 SmartMine. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-slate-400">
              <button className="hover:text-white transition-colors">Privacy</button>
              <button className="hover:text-white transition-colors">Terms</button>
              <button className="hover:text-white transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

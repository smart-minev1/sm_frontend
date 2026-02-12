import React, { useState } from 'react';
import { User } from '../../App';
import { mockUsers, mockMines } from '../../data/mockData';
import { UserPlus, Search, Edit, Trash2, Shield, Building, ChevronDown, UserCog, Mail, Filter, Zap } from 'lucide-react';

interface UserManagementProps {
  user: User;
}

export default function UserManagement({ user }: UserManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  // Filter users based on role - RMB Inspector should only see non-admin users
  const availableUsers = user.role === 'rmb_inspector' 
    ? mockUsers.filter(u => u.role !== 'admin')
    : mockUsers;

  const filteredUsers = availableUsers.filter(u => {
    const searchMatch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const roleMatch = filterRole === 'all' || u.role === filterRole;
    return searchMatch && roleMatch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <UserCog className="w-5 h-5 text-primary" />
            <h1 className="text-2xl font-bold text-white tracking-tight">Identity & Access</h1>
          </div>
          <p className="text-white/40 text-sm">Control platform access and organizational hierarchy</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-amber-400 text-black font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]"
        >
          <UserPlus className="w-5 h-5" />
          Add Access Key
        </button>
      </div>

      {/* Control Panel */}
      <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search personnel by name, email or company..."
                className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20 transition-all"
              />
            </div>
          </div>
          <div>
            <div className="relative">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="appearance-none w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-white cursor-pointer"
              >
                <option value="all" className="bg-[#0a0a0a]">All Clearances</option>
                <option value="site_manager" className="bg-[#0a0a0a]">Site Managers</option>
                <option value="managing_director" className="bg-[#0a0a0a]">Managing Directors</option>
                <option value="rmb_inspector" className="bg-[#0a0a0a]">RMB Inspectors</option>
                {user.role === 'admin' && <option value="admin" className="bg-[#0a0a0a]">Admins</option>}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Users Registry Table */}
      <div className="bg-white/5 rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-white/30">Personnel</th>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-white/30">Clearance</th>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-white/30">Organization</th>
                <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-white/30">Assignment</th>
                <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-white/30">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center text-white font-bold group-hover:border-primary/50 transition-colors">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-bold text-sm">{u.name}</p>
                        <p className="text-white/30 text-xs flex items-center gap-1.5 mt-0.5">
                           <Mail className="w-3 h-3" />
                           {u.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      u.role === 'admin' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                      u.role === 'rmb_inspector' ? 'bg-primary/10 text-primary border-primary/20' :
                      u.role === 'managing_director' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-white/60 font-medium text-sm">
                      <Building className="w-4 h-4 text-white/20" />
                      {u.company}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-white/40 text-sm font-medium">
                      {u.assignedMineId ? mockMines.find(m => m.id === u.assignedMineId)?.name : 'Global Scope'}
                    </p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2.5 bg-white/5 hover:bg-primary/20 border border-white/5 hover:border-primary/20 rounded-xl text-white/40 hover:text-primary transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-white/5 hover:bg-red-500/20 border border-white/5 hover:border-red-500/20 rounded-xl text-white/40 hover:text-red-500 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* High-Level Permissions Grid */}
      <div className="space-y-4">
         <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 px-2">Access Control Matrix</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { role: 'Admin', icon: Shield, color: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/20', perms: ['Full system access', 'User management', 'Global analytics'] },
            { role: 'RMB Inspector', icon: Shield, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20', perms: ['Inter-company access', 'Compliance feedback', 'Digital auditing'] },
            { role: 'Director', icon: Shield, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', perms: ['Asset oversight', 'Report authorization', 'Strategic metrics'] },
            { role: 'Manager', icon: Shield, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', perms: ['Unit monitoring', 'Incident logging', 'Worker safety'] }
          ].map((item, i) => (
            <div key={i} className={`p-6 rounded-2xl border ${item.border} ${item.bg} backdrop-blur-sm relative overflow-hidden group`}>
               <item.icon className={`absolute -right-4 -bottom-4 w-20 h-20 ${item.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
               <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${item.bg} border ${item.border}`}>
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <h4 className={`font-black text-xs uppercase tracking-widest ${item.color}`}>{item.role}</h4>
               </div>
               <ul className="space-y-2">
                 {item.perms.map((p, j) => (
                   <li key={j} className="text-[11px] text-white/60 flex items-center gap-2">
                      <div className={`w-1 h-1 rounded-full ${item.color}`} />
                      {p}
                   </li>
                 ))}
               </ul>
            </div>
          ))}
         </div>
      </div>

      {/* New User Overlay */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
            <div className="flex items-center justify-between mb-8">
               <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Provision New Access</h2>
                  <p className="text-white/40 text-sm">Assign credentials and clearance levels to new personnel.</p>
               </div>
               <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <Trash2 className="w-5 h-5 text-white/20" />
               </button>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 ml-1">Full Identity</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20"
                    placeholder="e.g., John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 ml-1">Secure Email</label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20"
                    placeholder="e.g., john@mining.rw"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 ml-1">Clearance Level</label>
                  <div className="relative">
                    <select className="appearance-none w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/50 text-white">
                      <option value="site_manager">Site Manager</option>
                      <option value="managing_director">Managing Director</option>
                      <option value="rmb_inspector">RMB Inspector</option>
                      <option value="admin">System Admin</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 ml-1">Enterprise</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/50 text-white placeholder-white/20"
                    placeholder="Company name"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 ml-1">Primary Asset Assignment</label>
                <div className="relative">
                  <select className="appearance-none w-full px-5 py-4 bg-black/60 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/50 text-white">
                    <option value="">Global/Unassigned</option>
                    {mockMines.map(mine => (
                      <option key={mine.id} value={mine.id}>{mine.name}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 rotate-90" />
                </div>
              </div>
              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-primary hover:bg-amber-400 text-black font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                >
                  Confirm Provision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
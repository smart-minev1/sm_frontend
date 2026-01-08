import React, { useState } from 'react';
import { User } from '../../App';
import { mockUsers, mockMines } from '../../data/mockData';
import { UserPlus, Search, Edit, Trash2, Shield, Building } from 'lucide-react';

interface UserManagementProps {
  user: User;
}

export default function UserManagement({ user }: UserManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  // RMB Inspector can see all users from all mines
  // Admin can see and manage all users
  const filteredUsers = mockUsers.filter(u => {
    const searchMatch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const roleMatch = filterRole === 'all' || u.role === filterRole;
    return searchMatch && roleMatch;
  });

  // Only admin can add/edit/delete users
  const canManageUsers = user.role === 'admin';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-900 dark:text-slate-100">
            {user.role === 'rmb_inspector' ? 'User Directory' : 'User Management'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {user.role === 'rmb_inspector' 
              ? 'View all users across different mines and companies'
              : 'Manage users, roles, and access control'}
          </p>
        </div>
        {canManageUsers && (
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Add New User
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Search Users</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-11 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
              />
            </div>
          </div>
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Filter by Role</label>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
            >
              <option value="all">All Roles</option>
              <option value="site_manager">Site Manager</option>
              <option value="managing_director">Managing Director</option>
              <option value="rmb_inspector">RMB Inspector</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-4 text-left text-slate-900 dark:text-slate-100">User</th>
                <th className="px-6 py-4 text-left text-slate-900 dark:text-slate-100">Role</th>
                <th className="px-6 py-4 text-left text-slate-900 dark:text-slate-100">Company</th>
                <th className="px-6 py-4 text-left text-slate-900 dark:text-slate-100">Assigned Mine</th>
                <th className="px-6 py-4 text-left text-slate-900 dark:text-slate-100">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-slate-900 dark:text-slate-100">{u.name}</p>
                      <p className="text-slate-600 dark:text-slate-400">{u.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-lg text-white ${
                      u.role === 'admin' ? 'bg-purple-500' :
                      u.role === 'rmb_inspector' ? 'bg-blue-500' :
                      u.role === 'managing_director' ? 'bg-green-500' :
                      'bg-orange-500'
                    }`}>
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <Building className="w-4 h-4 text-slate-400" />
                      {u.company}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-slate-700 dark:text-slate-300">
                      {u.assignedMineId ? mockMines.find(m => m.id === u.assignedMineId)?.name : 'All Mines'}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    {canManageUsers ? (
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <Edit className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </button>
                        <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400 text-sm">View Only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Permissions Info */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-slate-900 dark:text-slate-100 mb-4">Role Permissions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h4 className="text-purple-900 dark:text-purple-100">Admin</h4>
            </div>
            <ul className="text-purple-800 dark:text-purple-200 space-y-1">
              <li>• Full system access</li>
              <li>• User management</li>
              <li>• All mines access</li>
            </ul>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h4 className="text-blue-900 dark:text-blue-100">RMB Inspector</h4>
            </div>
            <ul className="text-blue-800 dark:text-blue-200 space-y-1">
              <li>• All companies access</li>
              <li>• View all users</li>
              <li>• Submit feedback</li>
              <li>• Compliance reports</li>
            </ul>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h4 className="text-green-900 dark:text-green-100">Managing Director</h4>
            </div>
            <ul className="text-green-800 dark:text-green-200 space-y-1">
              <li>• Company mines access</li>
              <li>• Approve reports</li>
              <li>• View all data</li>
            </ul>
          </div>

          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <h4 className="text-orange-900 dark:text-orange-100">Site Manager</h4>
            </div>
            <ul className="text-orange-800 dark:text-orange-200 space-y-1">
              <li>• Single mine access</li>
              <li>• Create reports</li>
              <li>• Monitor workers</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-2xl w-full">
            <h2 className="text-slate-900 dark:text-slate-100 mb-4">Add New User</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-2">Role</label>
                  <select className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100">
                    <option value="site_manager">Site Manager</option>
                    <option value="managing_director">Managing Director</option>
                    <option value="rmb_inspector">RMB Inspector</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-2">Company</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
                    placeholder="Company name"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-2">Assigned Mine (For Site Managers)</label>
                <select className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100">
                  <option value="">None</option>
                  {mockMines.map(mine => (
                    <option key={mine.id} value={mine.id}>{mine.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { 
  Users, 
  Code, 
  Trash2, 
  BarChart, 
  ShieldAlert, 
  Loader2, 
  User as UserIcon,
  MessageSquare,
  Activity,
  Globe,
  ExternalLink,
  Mail,
  Calendar
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        const { data: statsData } = await axios.get('/api/admin/stats');
        setData(statsData);
        
        if (activeTab === 'users') {
          const { data: userData } = await axios.get('/api/admin/users');
          setAllUsers(userData);
        }
        
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [activeTab]);

  const deleteUserHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        await axios.delete(`/api/admin/users/${id}`);
        setAllUsers(allUsers.filter(u => u._id !== id));
        // Refresh stats
        const { data: statsData } = await axios.get('/api/admin/stats');
        setData(statsData);
      } catch (err) {
        alert(err.response?.data?.message || err.message);
      }
    }
  };

  const deleteSnippetHandler = async (id) => {
    if (window.confirm('Delete this snippet as admin?')) {
      try {
        await axios.delete(`/api/admin/snippets/${id}`);
        // Refresh stats and recent snippets
        const { data: statsData } = await axios.get('/api/admin/stats');
        setData(statsData);
      } catch (err) {
        alert(err.response?.data?.message || err.message);
      }
    }
  };

  if (loading && !data) return (
    <div className="flex justify-center items-center h-[70vh]">
      <Loader2 className="animate-spin h-12 w-12 text-indigo-600" />
    </div>
  );

  if (error) return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-red-50 border border-red-100 rounded-3xl text-center">
      <ShieldAlert className="mx-auto text-red-500 mb-4" size={48} />
      <h2 className="text-2xl font-bold text-red-700 mb-2">Access Denied</h2>
      <p className="text-red-600 mb-6">{error}</p>
      <a href="/" className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition">Back to Home</a>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Admin Quick Profile */}
      <div className="bg-indigo-600 rounded-3xl p-8 mb-10 text-white shadow-xl shadow-indigo-100 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <img 
            src={user?.avatar} 
            alt="Admin" 
            className="w-24 h-24 rounded-full border-4 border-white/30 shadow-lg object-cover" 
          />
          <div className="absolute -bottom-2 -right-2 bg-amber-400 text-gray-900 p-1.5 rounded-full border-4 border-indigo-600">
            <ShieldAlert size={16} />
          </div>
        </div>
        <div className="flex-grow text-center md:text-left">
          <h2 className="text-3xl font-black mb-1">{user?.name}</h2>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-indigo-100 font-medium">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-sm border border-white/10">
              <Mail size={14} />
              {user?.email}
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-sm border border-white/10 uppercase tracking-wider">
              <ShieldAlert size={14} />
              {user?.role} Portal
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          {user?.github && (
            <a href={user.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition border border-white/10">
              <Globe size={20} />
            </a>
          )}
          {user?.linkedin && (
            <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition border border-white/10">
              <Globe size={20} />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
            <Activity className="text-indigo-600" size={36} />
            Dashboard
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Manage platform activity and users</p>
        </div>
        
        <div className="flex bg-gray-100 p-1.5 rounded-2xl">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'overview' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'users' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Manage Users
          </button>
        </div>
      </div>

      {activeTab === 'overview' && data && (
        <div className="space-y-10">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Users size={28} />
              </div>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-wider mb-1">Total Users</p>
              <h3 className="text-4xl font-black text-gray-900">{data.stats.users}</h3>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Code size={28} />
              </div>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-wider mb-1">Total Snippets</p>
              <h3 className="text-4xl font-black text-gray-900">{data.stats.snippets}</h3>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Activity size={28} />
              </div>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-wider mb-1">Communities</p>
              <h3 className="text-4xl font-black text-gray-900">{data.stats.communities}</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Recent Users */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Users size={20} className="text-indigo-500" />
                  Recent Users
                </h3>
              </div>
              <div className="divide-y divide-gray-50">
                {data.recentUsers.map(u => (
                  <div key={u._id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt="" className="w-10 h-10 rounded-full border border-gray-100" />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{u.name}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-300 bg-gray-50 px-2 py-1 rounded-md uppercase">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Snippets */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Code size={20} className="text-purple-500" />
                  Recent Snippets
                </h3>
              </div>
              <div className="divide-y divide-gray-50">
                {data.recentSnippets.map(s => (
                  <div key={s._id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                    <div className="truncate pr-4">
                      <p className="font-bold text-gray-900 text-sm truncate">{s.title}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        By <span className="font-medium text-indigo-500">{s.user?.name || 'Unknown'}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-md uppercase">
                        {s.language}
                      </span>
                      <button 
                        onClick={() => deleteSnippetHandler(s._id)}
                        className="p-2 text-gray-300 hover:text-red-500 transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">User Profile</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Contact & Socials</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Joined</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {allUsers.map(u => (
                  <tr key={u._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={u.avatar} alt="" className="w-12 h-12 rounded-2xl border border-gray-200 object-cover shadow-sm" />
                        <div>
                          <p className="font-bold text-gray-900">{u.name}</p>
                          <p className="text-xs text-indigo-500 font-bold uppercase tracking-tighter">ID: {u._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                           <Mail size={14} className="text-gray-400" />
                           {u.email}
                        </div>
                        <div className="flex items-center gap-2">
                           {u.github && (
                             <a href={u.github} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-gray-100 text-gray-500 hover:text-indigo-600 rounded-lg transition">
                               <Globe size={14} />
                             </a>
                           )}
                           {u.linkedin && (
                             <a href={u.linkedin} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-gray-100 text-gray-500 hover:text-indigo-600 rounded-lg transition">
                               <Globe size={14} />
                             </a>
                           )}
                           {u.leetcode && (
                             <a href={u.leetcode} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-gray-100 text-gray-500 hover:text-indigo-600 rounded-lg transition">
                               <ExternalLink size={14} />
                             </a>
                           )}
                           {!u.github && !u.linkedin && !u.leetcode && <span className="text-xs text-gray-300 italic">No social links</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${u.role === 'admin' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-gray-300" />
                        {new Date(u.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {u.role !== 'admin' && (
                        <button 
                          onClick={() => deleteUserHandler(u._id)}
                          className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition shadow-sm border border-red-100"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

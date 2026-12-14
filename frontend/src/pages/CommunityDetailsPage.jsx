import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Users, Code, Info, ArrowLeft, Loader2, UserPlus, LogOut, CheckCircle2 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import SnippetCard from '../components/SnippetCard';

const CommunityDetailsPage = () => {
  const { id } = useParams();
  const [community, setCommunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchCommunity = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/communities/${id}`);
      setCommunity(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunity();
  }, [id]);

  const handleJoin = async () => {
    try {
      setActionLoading(true);
      await axios.post(`/api/communities/${id}/join`);
      fetchCommunity();
      setActionLoading(false);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
      setActionLoading(false);
    }
  };

  const handleLeave = async () => {
    if (window.confirm('Are you sure you want to leave this community?')) {
      try {
        setActionLoading(true);
        await axios.post(`/api/communities/${id}/leave`);
        fetchCommunity();
        setActionLoading(false);
      } catch (err) {
        alert(err.response?.data?.message || err.message);
        setActionLoading(false);
      }
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <Loader2 className="animate-spin h-12 w-12 text-indigo-600" />
    </div>
  );

  if (error) return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-red-50 text-red-600 p-8 rounded-3xl border border-red-100 text-center">
        <h2 className="text-2xl font-bold mb-2">Community not found</h2>
        <p className="mb-6">{error}</p>
        <Link to="/communities" className="inline-flex items-center space-x-2 font-bold hover:underline">
          <ArrowLeft size={18} />
          <span>Back to communities</span>
        </Link>
      </div>
    </div>
  );

  const isMember = user && community.members.some(m => m._id === user._id);
  const isOwner = user && community.owner._id === user._id;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-12">
        <div className="h-48 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
          <Link 
            to="/communities" 
            className="absolute top-6 left-6 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-xl transition shadow-sm"
          >
            <ArrowLeft size={20} />
          </Link>
        </div>
        <div className="px-8 pb-8 flex flex-col md:flex-row md:items-end gap-8 -mt-12">
          <div className="relative">
            <img 
              src={community.avatar} 
              alt={community.name} 
              className="w-32 h-32 rounded-3xl border-4 border-white bg-white shadow-xl object-cover" 
            />
            {isMember && (
              <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1.5 rounded-full border-4 border-white shadow-sm">
                <CheckCircle2 size={16} />
              </div>
            )}
          </div>
          <div className="flex-grow">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2 truncate max-w-xl">{community.name}</h1>
            <div className="flex items-center space-x-4 text-gray-500 font-medium">
              <span className="flex items-center space-x-1">
                <Users size={16} className="text-indigo-500" />
                <span>{community.members.length} members</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Code size={16} className="text-purple-500" />
                <span>{community.snippets.length} snippets</span>
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {user && (
              isOwner ? (
                <div className="bg-amber-50 text-amber-600 px-6 py-3 rounded-xl font-bold border border-amber-100 italic">
                  👑 You are the Creator
                </div>
              ) : isMember ? (
                <button 
                  onClick={handleLeave}
                  disabled={actionLoading}
                  className="flex items-center space-x-2 bg-gray-50 hover:bg-red-50 text-gray-500 hover:text-red-500 px-6 py-3 rounded-xl transition font-bold border border-gray-100"
                >
                  {actionLoading ? <Loader2 className="animate-spin" size={20} /> : <LogOut size={20} />}
                  <span>Leave Community</span>
                </button>
              ) : (
                <button 
                  onClick={handleJoin}
                  disabled={actionLoading}
                  className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl transition font-bold shadow-lg shadow-indigo-100"
                >
                  {actionLoading ? <Loader2 className="animate-spin" size={20} /> : <UserPlus size={20} />}
                  <span>Join Community</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center space-x-2 mb-2">
              <Info size={24} className="text-indigo-600" />
              <h2 className="text-2xl font-bold text-gray-900">About this Community</h2>
            </div>
            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm leading-relaxed text-gray-600 text-lg">
              {community.description}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <Code size={24} className="text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">Community Snippets</h2>
              </div>
              {isMember && (
                <Link to="/snippet/new" className="text-sm font-bold text-indigo-600 hover:underline">
                  + Add Snippet
                </Link>
              )}
            </div>
            
            {community.snippets.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <p className="text-gray-400 font-medium">No snippets shared in this community yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {community.snippets.map((snippet) => (
                  <SnippetCard key={snippet._id} snippet={snippet} />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-12">
          <section>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <Users size={20} className="text-indigo-600" />
              <span>Members</span>
            </h3>
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
              {community.members.map((member) => (
                <div key={member._id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-xl transition">
                  <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full border border-gray-100" />
                  <div>
                    <p className="font-bold text-gray-900 truncate w-32">{member.name}</p>
                    {member._id === community.owner._id && (
                      <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">Creator</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          <section className="bg-indigo-900 rounded-3xl p-8 text-white">
            <h3 className="text-lg font-bold mb-4">Community Spirit</h3>
            <p className="text-indigo-200 text-sm leading-relaxed mb-6 italic">
              "Individually, we are one drop. Together, we are an ocean of code."
            </p>
            <div className="w-full h-1 bg-indigo-500/30 rounded-full overflow-hidden">
               <div className="h-full bg-white w-2/3"></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CommunityDetailsPage;

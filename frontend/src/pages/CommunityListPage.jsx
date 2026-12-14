import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Users, Plus, Loader2 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const CommunityListPage = () => {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/communities');
      setCommunities(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Developer Communities</h1>
          <p className="text-lg text-gray-500">Join a community of like-minded developers sharing specialized code.</p>
        </div>
        {user && (
          <Link 
            to="/communities/new" 
            className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition font-bold shadow-lg shadow-indigo-100"
          >
            <Plus size={20} />
            <span>Create Community</span>
          </Link>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin h-12 w-12 text-indigo-600" />
        </div>
      ) : error ? (
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center">
          <p className="font-bold">Error loading communities</p>
          <p>{error}</p>
        </div>
      ) : communities.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <Users size={64} className="mx-auto text-gray-200 mb-6" />
          <p className="text-2xl text-gray-500 font-bold mb-4">No communities found</p>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">Be the first to start a developer community and share knowledge!</p>
          {user && (
            <Link to="/communities/new" className="text-indigo-600 font-bold hover:underline">
              Create one now →
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {communities.map((community) => (
            <Link 
              key={community._id} 
              to={`/communities/${community._id}`}
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 p-8 flex flex-col"
            >
              <div className="flex items-center space-x-4 mb-6">
                <img 
                  src={community.avatar} 
                  alt={community.name} 
                  className="w-16 h-16 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition duration-300" 
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition truncate w-40">
                    {community.name}
                  </h3>
                  <p className="text-sm text-gray-400 font-medium">By {community.owner?.name}</p>
                </div>
              </div>
              
              <p className="text-gray-500 line-clamp-2 mb-8 flex-grow leading-relaxed">
                {community.description}
              </p>
              
              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex -space-x-2">
                  {[...Array(Math.min(3, community.members.length))].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i + community._id}`} alt="Member" />
                    </div>
                  ))}
                  {community.members.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-indigo-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">
                      +{community.members.length - 3}
                    </div>
                  )}
                </div>
                <div className="text-sm font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
                  Join Community →
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunityListPage;

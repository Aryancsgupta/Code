import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Layout, MessageSquare, Image as ImageIcon, ArrowLeft, Loader2 } from 'lucide-react';

const CreateCommunityPage = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await axios.post('/api/communities', { name, description });
      navigate('/communities');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-500 hover:text-indigo-600 transition mb-8 font-medium"
      >
        <ArrowLeft size={20} />
        <span>Back to communities</span>
      </button>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white">
          <h1 className="text-3xl font-extrabold mb-2">Start a Community</h1>
          <p className="text-indigo-100 italic">"Build the hub where knowledge flows freely."</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 font-medium">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
              <Layout size={18} className="text-indigo-500" />
              <span>Community Name</span>
            </label>
            <input 
              type="text" 
              required
              placeholder="e.g. React Masters, Python Pro, Web Workers"
              className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <p className="text-xs text-gray-400">Choose a catchy and short name for your community.</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center space-x-2">
              <MessageSquare size={18} className="text-indigo-500" />
              <span>Description</span>
            </label>
            <textarea 
              required
              rows={4}
              placeholder="What is this community about? Who should join?"
              className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
             <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-gray-300 border border-gray-100">
                  <ImageIcon size={32} />
                </div>
                <div>
                  <p className="font-bold text-gray-700">Community Avatar</p>
                  <p className="text-sm text-gray-400">Default avatar will be assigned. You can change this later.</p>
                </div>
             </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <span>Create Community Now</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCommunityPage;

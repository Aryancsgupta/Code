import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Link as LinkIcon, Save, CheckCircle, Info, Edit, Trash2, Upload } from 'lucide-react';
// Note: social icons might be named differently in this version, so we'll use fallbacks or safer names if needed.
const Github = User; 
const Linkedin = User;
const ExternalLink = Info;

const ProfilePage = () => {
  const { user, setUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
    linkedin: user?.linkedin || '',
    github: user?.github || '',
    leetcode: user?.leetcode || '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [mySnippets, setMySnippets] = useState([]);
  const [snippetsLoading, setSnippetsLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchMySnippets = async () => {
      try {
        // Fetch only this user's snippets from the backend
        const { data } = await axios.get(`/api/snippets?user=${user._id}&limit=1000`);
        setMySnippets(data.snippets);
        setSnippetsLoading(false);
      } catch (err) {
        console.error('Error fetching snippets', err);
        setSnippetsLoading(false);
      }
    };
    if (user) fetchMySnippets();
  }, [user]);

  const deleteSnippet = async (id) => {
    if (window.confirm('Delete this snippet?')) {
      try {
        await axios.delete(`/api/snippets/${id}`);
        setMySnippets(mySnippets.filter(s => s._id !== id));
      } catch (err) {
        alert('Failed to delete');
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const uploadData = new FormData();
    uploadData.append('image', file);
    setUploading(true);

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const { data } = await axios.post('/api/upload', uploadData, config);

      setFormData((prev) => ({
        ...prev,
        avatar: 'http://localhost:5000' + data.image,
      }));
      setUploading(false);
      setMessage({ type: 'success', text: 'Image uploaded successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error uploading image' });
      setUploading(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.put('/api/auth/profile', formData);
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Error updating profile' });
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header Section */}
        <div className="bg-indigo-600 h-32 relative">
          <div className="absolute -bottom-12 left-8">
            <div className="p-1 bg-white rounded-full">
              <img 
                src={formData.avatar || 'https://via.placeholder.com/150'} 
                alt="Profile" 
                className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
              />
            </div>
          </div>
        </div>

        <div className="pt-16 pb-8 px-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
              <p className="text-gray-500">{user?.email}</p>
            </div>
            <div className="flex space-x-2">
              {user?.github && (
                <a href={user.github} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-indigo-600 transition bg-gray-50 rounded-lg">
                  <Github size={20} />
                </a>
              )}
              {user?.linkedin && (
                <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-indigo-600 transition bg-gray-50 rounded-lg">
                  <Linkedin size={20} />
                </a>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
                    placeholder="Your Name"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl cursor-not-allowed outline-none text-gray-500"
                    placeholder="Email"
                    disabled
                  />
                </div>
              </div>

              {/* Avatar URL / Upload */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Profile Picture</label>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-grow">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="url"
                      name="avatar"
                      value={formData.avatar}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
                      placeholder="https://example.com/my-avatar.jpg"
                    />
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-400 font-bold mx-2">OR</span>
                    <label className="cursor-pointer bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 px-4 py-2.5 rounded-xl font-bold transition shadow-sm border border-indigo-100 flex items-center space-x-2 whitespace-nowrap">
                      {uploading ? (
                         <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                      ) : (
                         <Upload size={18} />
                      )}
                      <span>{uploading ? 'Uploading...' : 'Browse Image'}</span>
                      <input 
                        type="file" 
                        className="hidden" 
                        onChange={uploadFileHandler} 
                        accept="image/*"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* LinkedIn */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">LinkedIn URL</label>
                <div className="relative">
                  <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
              </div>

              {/* GitHub */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">GitHub URL</label>
                <div className="relative">
                  <Github className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="url"
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
                    placeholder="https://github.com/username"
                  />
                </div>
              </div>

              {/* LeetCode */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">LeetCode URL</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="url"
                    name="leetcode"
                    value={formData.leetcode}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition outline-none"
                    placeholder="https://leetcode.com/username"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              {message && (
                <div className={`flex items-center space-x-2 text-sm ${message.type === 'success' ? 'text-green-600' : 'text-red-600 animate-bounce'}`}>
                  {message.type === 'success' && <CheckCircle size={16} />}
                  <span className="font-medium">{message.text}</span>
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="ml-auto flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl transition font-bold shadow-lg shadow-indigo-200 disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Updating...
                  </span>
                ) : (
                  <>
                    <Save size={20} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* My Snippets Section */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6 px-4">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-3">
              <LinkIcon size={20} />
            </span>
            My Snippets
          </h2>
          <div className="text-sm text-gray-500 font-medium">
            {mySnippets.length} {mySnippets.length === 1 ? 'snippet' : 'snippets'} published
          </div>
        </div>

        {snippetsLoading ? (
           <div className="flex justify-center p-12">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
           </div>
        ) : mySnippets.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
            <p className="text-gray-500 mb-6">You haven't created any snippets yet.</p>
            <a href="/snippet/new" className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
              Create My First Snippet
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mySnippets.map((snippet) => (
              <div key={snippet._id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition group">
                <div className="flex justify-between items-start mb-4">
                  <a href={`/snippet/${snippet._id}`} className="font-bold text-gray-900 hover:text-indigo-600 transition truncate pr-4">
                    {snippet.title}
                  </a>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 py-1 rounded">
                    {snippet.language}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs text-gray-400">
                    {new Date(snippet.createdAt).toLocaleDateString()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <a 
                      href={`/snippet/edit/${snippet._id}`}
                      className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </a>
                    <button 
                      onClick={() => deleteSnippet(snippet._id)}
                      className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;

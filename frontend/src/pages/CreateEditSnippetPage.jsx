import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Save, Loader2, X } from 'lucide-react';
import CodeEditor from '../components/CodeEditor';

const CreateEditSnippetPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  const [isPublic, setIsPublic] = useState(true);
  const [communityId, setCommunityId] = useState('');
  const [userCommunities, setUserCommunities] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserCommunities = async () => {
      try {
        const { data } = await axios.get('/api/communities');
        // Filter those where user is member (for now we allow any community since the app is open)
        // In a real app we might only show those they are members of.
        setUserCommunities(data);
      } catch (err) {
        console.error('Failed to fetch communities');
      }
    };
    fetchUserCommunities();

    if (isEdit) {
      const fetchSnippet = async () => {
        try {
          const { data } = await axios.get(`/api/snippets/${id}`);
          setTitle(data.title);
          setCode(data.code);
          setLanguage(data.language);
          setTags(data.tags);
          setIsPublic(data.isPublic);
          setCommunityId(data.community || '');
          setInitialLoading(false);
        } catch (err) {
          setError(err.response?.data?.message || err.message);
          setInitialLoading(false);
        }
      };
      fetchSnippet();
    }
  }, [id, isEdit]);

  const addTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!title || !code) {
      setError('Title and code are required.');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      const payload = { title, code, language, tags, isPublic, communityId };
      
      if (isEdit) {
        await axios.put(`/api/snippets/${id}`, payload);
        navigate(`/snippet/${id}`);
      } else {
        const { data } = await axios.post('/api/snippets', payload);
        navigate(`/snippet/${data._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin h-10 w-10 text-indigo-600" /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">
        {isEdit ? 'Edit Snippet' : 'Create New Snippet'}
      </h1>

      {error && <div className="mb-6 bg-red-50 text-red-500 p-4 rounded-xl font-medium border border-red-100">{error}</div>}

      <form onSubmit={submitHandler} className="space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Title <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={title}
                required
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-5 py-3 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition bg-gray-50"
                placeholder="e.g. Authentication Middleware"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-5 py-3 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition bg-gray-50 font-medium"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="html">HTML</option>
                  <option value="css">CSS</option>
                  <option value="cpp">C++</option>
                  <option value="csharp">C#</option>
                  <option value="go">Go</option>
                  <option value="rust">Rust</option>
                  <option value="sql">SQL</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Community</label>
                <select
                  value={communityId}
                  onChange={(e) => setCommunityId(e.target.value)}
                  className="w-full px-5 py-3 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition bg-gray-50 font-medium"
                >
                  <option value="">None (Personal)</option>
                  {userCommunities.map(c => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3">Code Content <span className="text-red-500">*</span></label>
            <div className="rounded-xl overflow-hidden border border-gray-100">
              <CodeEditor
                value={code}
                onChange={(e) => setCode(e.target.value)}
                language={language}
              />
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-3">Tags</label>
             <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={addTag}
                className="w-full px-5 py-3 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition bg-gray-50 mb-4"
                placeholder="Type and press Enter (e.g. react, hooks)"
              />
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, idx) => (
                  <span key={idx} className="bg-white text-indigo-600 px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-sm border border-gray-100 group transition hover:border-indigo-200">
                    #{tag}
                    <button type="button" onClick={() => removeTag(tag)} className="ml-2 text-gray-300 group-hover:text-red-400 transition">
                      <X size={16} />
                    </button>
                  </span>
                ))}
              </div>
          </div>

          <div className="flex items-center bg-gray-50 p-4 rounded-2xl">
            <input
              id="isPublic"
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="h-6 w-6 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded-lg cursor-pointer"
            />
            <label htmlFor="isPublic" className="ml-4 block text-sm font-bold text-gray-700 cursor-pointer">
              Make snippet public <span className="text-xs font-normal text-gray-400 ml-1">(Visible in global search)</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition shadow-sm disabled:bg-indigo-400"
          >
            {loading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : <Save className="mr-2 h-5 w-5" />}
            {isEdit ? 'Update Snippet' : 'Save Snippet'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateEditSnippetPage;

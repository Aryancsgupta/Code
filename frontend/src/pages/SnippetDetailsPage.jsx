import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Copy, Check, Edit, Trash2, Heart, Bot, Loader2, Code2, ArrowLeft, Play } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-markup';

const SnippetDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);

  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  
  // AI State
  const [explanation, setExplanation] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const codeRef = useRef(null);

  useEffect(() => {
    const fetchSnippet = async () => {
      try {
        const { data } = await axios.get(`/api/snippets/${id}`);
        setSnippet(data);
        if (user && user.favorites) {
          setIsFavorited(user.favorites.includes(id));
        }
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchSnippet();
  }, [id, user]);

  useEffect(() => {
    if (snippet && codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [snippet]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const deleteHandler = async () => {
    if (window.confirm('Are you sure you want to delete this snippet?')) {
      try {
        await axios.delete(`/api/snippets/${id}`);
        navigate('/');
      } catch (err) {
        alert(err.response?.data?.message || err.message);
      }
    }
  };

  const favoriteHandler = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const { data } = await axios.post(`/api/snippets/${id}/favorite`);
      setIsFavorited(data.isFavorited);
      setSnippet(prev => ({ ...prev, favoritesCount: data.favoritesCount }));
      
      // Update local storage user context manually for simple sync
      const updatedUser = { ...user };
      if (data.isFavorited) {
          updatedUser.favorites = [...(user.favorites || []), id];
      } else {
          updatedUser.favorites = (user.favorites || []).filter(fav => fav !== id);
      }
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const explainCode = async () => {
    if (!user) {
       alert("You must be logged in to use AI explain.");
       return;
    }
    try {
      setAiLoading(true);
      setAiError(null);
      const { data } = await axios.post('/api/ai/explain', {
        code: snippet.code
      });
      setExplanation(data.explanation);
      setAiLoading(false);
    } catch (err) {
      setAiError(err.response?.data?.message || err.response?.data?.error || 'Failed to generate explanation');
      setAiLoading(false);
    }
  };

  const runCodeInBrowser = () => {
    // In-browser execution for JavaScript only
    try {
      let logs = [];
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;
      
      console.log = (...args) => {
        logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
        originalLog.apply(console, args);
      };
      console.error = (...args) => {
        logs.push('ERROR: ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
        originalError.apply(console, args);
      };
      console.warn = (...args) => {
        logs.push('WARN: ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
        originalWarn.apply(console, args);
      };

      const result = new Function(snippet.code)();
      
      console.log = originalLog;
      console.error = originalError;
      console.warn = originalWarn;

      if (result !== undefined) {
        logs.push(`Returns: ${typeof result === 'object' ? JSON.stringify(result) : result}`);
      }
      
      return logs.join('\n') || 'Execution complete with no output.';
    } catch (err) {
      return `Error: ${err.message}`;
    }
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');

    // For JavaScript, try in-browser first
    if (snippet.language === 'javascript') {
      const browserOutput = runCodeInBrowser();
      setOutput(browserOutput);
      setIsRunning(false);
      return;
    }

    // For all other languages, call the backend API
    try {
      const { data } = await axios.post('/api/run', {
        code: snippet.code,
        language: snippet.language,
      });
      setOutput(data.output || 'Execution complete with no output.');
      if (data.engine === 'AI Simulation') {
        setOutput(prev => `⚡ AI Simulated Output:\n${prev}`);
      }
    } catch (err) {
      setOutput(`Error: ${err.response?.data?.error || err.message}`);
    } finally {
      setIsRunning(false);
    }
  };


  if (loading) return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin h-10 w-10 text-indigo-600" /></div>;
  if (error) return <div className="bg-red-50 text-red-500 p-4 rounded-lg border border-red-100">{error}</div>;
  if (!snippet) return null;

  const isOwner = user && snippet.user && snippet.user._id === user._id;
  const languageClass = `language-${snippet.language === 'html' ? 'markup' : snippet.language}`;

  return (
    <div className="max-w-5xl mx-auto py-6">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-indigo-600 flex items-center font-medium transition">
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header Options */}
        <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{snippet.title}</h1>
            <div className="flex items-center text-sm text-gray-500 space-x-4">
              <span className="flex items-center">
                {snippet.user && (
                    <>
                        <img src={snippet.user.avatar} alt="Avatar" className="w-6 h-6 rounded-full mr-2" />
                        <span className="font-medium text-gray-700">{snippet.user.name}</span>
                    </>
                )}
              </span>
              <span>•</span>
              <span>{new Date(snippet.createdAt).toLocaleDateString()}</span>
              {!snippet.isPublic && (
                <>
                  <span>•</span>
                  <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-xs font-bold">Private</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={favoriteHandler}
              className={`flex-1 md:flex-none flex items-center justify-center space-x-2 px-4 py-2 border rounded-lg font-medium transition ${
                isFavorited 
                  ? 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100' 
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Heart size={18} fill={isFavorited ? "currentColor" : "none"} />
              <span>{snippet.favoritesCount || 0}</span>
            </button>
            
            {isOwner && (
              <>
                <Link
                  to={`/snippet/edit/${snippet._id}`}
                  className="flex items-center justify-center space-x-1 px-4 py-2 border border-gray-200 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  <Edit size={18} />
                  <span className="hidden sm:inline">Edit</span>
                </Link>
                <button
                  onClick={deleteHandler}
                  className="flex items-center justify-center space-x-1 px-4 py-2 border border-red-200 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                >
                  <Trash2 size={18} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[300px] bg-gray-900 flex flex-col relative">
           <div className="absolute top-0 right-0 left-0 bg-gray-800 px-4 py-2 flex justify-between items-center z-10 border-b border-gray-700">
             <div className="flex items-center space-x-2 text-gray-400 text-sm font-mono">
               <Code2 size={16} />
               <span className="uppercase">{snippet.language}</span>
             </div>
             <div className="flex items-center space-x-3">
               <button
                    onClick={runCode}
                    disabled={isRunning}
                    className="flex items-center space-x-1 text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded transition disabled:opacity-50"
                  >
                    {isRunning ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                    <span className="font-bold">{isRunning ? 'Running...' : 'Run Code'}</span>
                  </button>
               <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-1 text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 px-3 py-1.5 rounded transition"
                >
                  {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
             </div>
           </div>
           
           <div className="pt-12 p-6 flex-grow overflow-x-auto">
             <pre className="m-0 !p-0 !bg-transparent text-sm">
                <code ref={codeRef} className={languageClass}>
                  {snippet.code}
                </code>
             </pre>
           </div>
           
           {/* Output Window */}
           {output && (
             <div className="border-t border-gray-700 bg-black p-4">
               <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center justify-between">
                 <span>Terminal Output</span>
                 <button onClick={() => setOutput('')} className="text-gray-500 hover:text-gray-300">Clear</button>
               </div>
               <pre className="text-sm font-mono text-green-400 whitespace-pre-wrap m-0 p-0 overflow-x-auto">
                 {output}
               </pre>
             </div>
           )}
        </div>

        {/* Tags */}
        {snippet.tags && snippet.tags.length > 0 && (
          <div className="p-6 md:p-8 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-2">
            {snippet.tags.map((tag, idx) => (
              <span key={idx} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                #{tag}
              </span>
            ))}
          </div>
        )}

      </div>

      {/* AI Explanation Section */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-indigo-100 overflow-hidden">
        <div className="bg-indigo-50 border-b border-indigo-100 p-6 flex justify-between items-center cursor-pointer" onClick={!explanation ? explainCode : undefined}>
           <div>
             <h3 className="text-lg font-bold text-indigo-900 flex items-center">
               <Bot size={24} className="mr-2 text-indigo-600" />
               AI Code Explanation
             </h3>
             {!explanation && !aiLoading && <p className="text-sm text-indigo-600 mt-1">Click the button to generate an explanation.</p>}
           </div>
           {!explanation && (
             <button
               onClick={(e) => { e.stopPropagation(); explainCode() }}
               disabled={aiLoading}
               className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition shadow-sm disabled:bg-indigo-400 flex items-center"
             >
               {aiLoading ? <><Loader2 className="animate-spin mr-2 h-5 w-5" /> Analyzing...</> : 'Explain Code'}
             </button>
           )}
        </div>
        
        {aiError && <div className="p-6 bg-red-50 text-red-600 border-b border-red-100">{aiError}</div>}
        
        {explanation && (
          <div className="p-6 md:p-8 prose prose-indigo max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
            {explanation}
          </div>
        )}
      </div>

    </div>
  );
};

export default SnippetDetailsPage;

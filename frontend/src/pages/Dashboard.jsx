import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SnippetCard from '../components/SnippetCard';
import SearchFilterBar from '../components/SearchFilterBar';
import { Loader2, Code2, Shield, Zap, Users, Info } from 'lucide-react';

const Dashboard = () => {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [keyword, setKeyword] = useState('');
  const [language, setLanguage] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchSnippets = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/snippets?keyword=${keyword}&language=${language}&page=${page}`);
      setSnippets(data.snippets);
      setPages(data.pages);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, [keyword, language, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="py-16 md:py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight mb-6">
          Supercharge Your Workflow
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          The ultimate platform for developers to discover, share, and organize code snippets. 
          Stop reinventing the wheel and start building faster.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#explore" className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200">
            Explore Snippets
          </a>
          <a href="#about" className="bg-white text-indigo-600 border border-indigo-100 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition-all">
            Learn More
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-100">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
            <Zap size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
          <p className="text-gray-500">Quickly find the snippets you need with our high-performance search and filtering system.</p>
        </div>
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
            <Shield size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Storage</h3>
          <p className="text-gray-500">Your code is safely stored and indexed, ready for you whenever you need it from any device.</p>
        </div>
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
            <Users size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Community First</h3>
          <p className="text-gray-500">Join a growing community of developers sharing knowledge and solving problems together.</p>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="py-8 bg-indigo-50/50 rounded-3xl px-8 md:px-16 my-6 border border-indigo-100/50">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-bold mb-6">
              <Info size={16} />
              <span>About SnippetHub</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
              Why we built SnippetHub?
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We know the struggle of searching through old projects or StackOverflow for that one specific function you wrote months ago.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              SnippetHub was created to be your personal cloud-based library for code. Save your best solutions, categorize them, and help others in the process. It's built by developers, for developers.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-bold text-indigo-600">10k+</p>
                <p className="text-gray-500 font-medium">Snippets Shared</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-purple-600">5k+</p>
                <p className="text-gray-500 font-medium">Active Users</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative">
             <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-100 transform rotate-2">
                <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm text-gray-300">
                  <p className="text-blue-400">// Beautifully organized snippets</p>
                  <p className="text-purple-400">const</p> <span className="text-yellow-400">productivity</span> = <span className="text-purple-400">() =&gt;</span> &#123;
                  <br />
                  &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-green-400">'Unlimited'</span>;
                  <br />
                  &#125;;
                </div>
             </div>
             <div className="absolute -bottom-6 -left-6 bg-indigo-600 text-white p-4 rounded-xl shadow-xl transform -rotate-3 hidden md:block">
               <span className="font-bold flex items-center gap-2"><Code2 size={20} /> Built for speed</span>
             </div>
          </div>
        </div>
      </div>

      {/* Snippets Explorer */}
      <div id="explore" className="pt-20 pb-16 scroll-mt-20">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Explore the Library</h2>
            <p className="text-lg text-gray-500">Discover and find the perfect code snippet for your project.</p>
          </div>
          <div className="md:w-auto w-full">
            <SearchFilterBar onSearch={setKeyword} onFilterLanguage={setLanguage} />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="animate-spin h-12 w-12 text-indigo-600" />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center">
            <p className="font-bold mb-2">Something went wrong</p>
            <p>{error}</p>
          </div>
        ) : snippets.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <Code2 size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-xl text-gray-500 font-medium">No snippets match your search criteria.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {snippets.map((snippet) => (
                <SnippetCard key={snippet._id} snippet={snippet} />
              ))}
            </div>

            {pages > 1 && (
              <div className="flex justify-center mt-16 space-x-3">
                {[...Array(pages).keys()].map((p) => (
                  <button
                    key={p + 1}
                    onClick={() => {
                      setPage(p + 1);
                      document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`h-12 w-12 rounded-xl flex items-center justify-center font-bold transition shadow-sm ${
                      page === p + 1
                        ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-lg'
                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
                    }`}
                  >
                    {p + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      
      {/* CTA Section */}
      <div className="bg-gray-900 rounded-3xl p-12 text-center my-20">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to share your code?</h2>
        <p className="text-gray-400 mb-10 max-w-xl mx-auto">Join thousands of developers and start contributing to the community today.</p>
        <div className="flex justify-center gap-4">
          <a href="/register" className="bg-white text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition">Get Started</a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

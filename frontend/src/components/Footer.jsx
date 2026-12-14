import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Heart, Globe, ExternalLink, Mail, Zap, Users, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-4 pb-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* About Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-3 group">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg group-hover:scale-105 transition-transform">
                <Code2 size={22} className="text-white" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">SnippetHub</span>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-2 max-w-md" style={{ fontSize: '15px' }}>
              SnippetHub is a cloud-based platform built for developers to save, share, and discover 
              code snippets across multiple programming languages. Organize your best solutions, 
              collaborate within communities, and accelerate your development workflow.
            </p>
            <a href="mailto:ag8080677@gmail.com" className="inline-flex items-center space-x-2 text-gray-400 hover:text-indigo-400 transition-colors mb-2">
              <Mail size={16} />
              <span style={{ fontSize: '14px' }}>ag8080677@gmail.com</span>
            </a>
            <div className="flex items-center space-x-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-indigo-600 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Globe size={18} />
              </a>
              <a href="https://www.linkedin.com/in/aryan-gupta-680632285" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <ExternalLink size={18} />
              </a>
              <a href="mailto:ag8080677@gmail.com"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-rose-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Quick Links</h3>
            <ul className="space-y-1.5">
              <li>
                <Link to="/" className="text-gray-400 hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 group-hover:bg-indigo-400 transition-colors"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/communities" className="text-gray-400 hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 group-hover:bg-indigo-400 transition-colors"></span>
                  Communities
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="text-gray-400 hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 group-hover:bg-indigo-400 transition-colors"></span>
                  Favorites
                </Link>
              </li>
              <li>
                <Link to="/snippet/new" className="text-gray-400 hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 group-hover:bg-indigo-400 transition-colors"></span>
                  New Snippet
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-400 hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 group-hover:bg-indigo-400 transition-colors"></span>
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Features Highlights */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Features</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-3">
                <div className="mt-0.5 w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(99,102,241,0.1)' }}>
                  <Zap size={14} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-gray-300 text-sm font-medium">AI Code Explain</p>
                  <p className="text-gray-500 text-xs">Get instant AI explanations</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-0.5 w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(16,185,129,0.1)' }}>
                  <Code2 size={14} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-gray-300 text-sm font-medium">Run Code Online</p>
                  <p className="text-gray-500 text-xs">Execute snippets in-browser</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-0.5 w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(168,85,247,0.1)' }}>
                  <Users size={14} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-300 text-sm font-medium">Communities</p>
                  <p className="text-gray-500 text-xs">Share code with your team</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-0.5 w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(245,158,11,0.1)' }}>
                  <Shield size={14} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-gray-300 text-sm font-medium">Private Snippets</p>
                  <p className="text-gray-500 text-xs">Keep your code secure</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} <span className="text-gray-400 font-medium">SnippetHub</span>. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center">
            Made with <Heart size={14} className="text-rose-500 mx-1.5" fill="currentColor" /> by{' '}
            <span className="text-indigo-400 font-medium ml-1">Aryan Gupta</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

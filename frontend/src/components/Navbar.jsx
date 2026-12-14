import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Code, LogOut, Heart, Plus, User, Users, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setShowProfile(false);
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition">
          <Code size={28} strokeWidth={2.5} />
          <span className="font-bold text-xl hidden sm:block">SnippetHub</span>
        </Link>

        <div className="hidden md:flex items-center space-x-1 ml-4 flex-grow">
          <Link to="/communities" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-lg font-medium transition flex items-center space-x-1">
            <Users size={18} />
            <span>Communities</span>
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="text-amber-600 hover:text-amber-700 px-3 py-2 rounded-lg font-medium transition flex items-center space-x-1">
              <ShieldAlert size={18} />
              <span>Manage (Admin)</span>
            </Link>
          )}
        </div>

        <div className="flex items-center space-x-4 sm:space-x-6">
          {user ? (
            <>
              <Link to="/favorites" className="flex items-center space-x-1 text-gray-600 hover:text-rose-500 transition">
                <Heart size={20} />
                <span className="hidden sm:block font-medium">Favorites</span>
              </Link>
              <Link to="/snippet/new" className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg transition font-medium shadow-sm">
                <Plus size={20} />
                <span className="hidden sm:block">New Snippet</span>
              </Link>
              
              <div className="h-8 w-px bg-gray-200 mx-2"></div>
              
              <div className="relative">
                <button 
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-full p-0.5 transition"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt="Avatar" className="w-9 h-9 rounded-full border border-gray-300 object-cover" />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 border border-indigo-200">
                      <User size={20} />
                    </div>
                  )}
                </button>

                {showProfile && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowProfile(false)}
                    ></div>
                    <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 z-20 py-2 transform origin-top-right transition-all">
                      <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50 rounded-t-xl">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Signed in as</p>
                        <p className="font-bold text-gray-800 truncate">{user.name}</p>
                        <p className="text-sm text-gray-500 truncate">{user.email}</p>
                      </div>
                      
                      <div className="py-2">
                        <Link 
                          to="/profile" 
                          onClick={() => setShowProfile(false)}
                          className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition"
                        >
                          <User size={18} />
                          <span className="font-medium">My Profile</span>
                        </Link>
                        <Link 
                          to="/favorites" 
                          onClick={() => setShowProfile(false)}
                          className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition"
                        >
                          <Heart size={18} />
                          <span className="font-medium">Saved Snippets</span>
                        </Link>
                        {user.role === 'admin' && (
                          <Link 
                            to="/admin" 
                            onClick={() => setShowProfile(false)}
                            className="flex items-center space-x-3 px-4 py-2.5 text-sm text-amber-600 hover:bg-amber-50 hover:text-amber-700 transition"
                          >
                            <ShieldAlert size={18} />
                            <span className="font-medium">Admin Dashboard</span>
                          </Link>
                        )}
                      </div>

                      <div className="border-t border-gray-50 pt-2 px-2">
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-3 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition font-medium"
                        >
                          <LogOut size={18} />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium transition">Login</Link>
              <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

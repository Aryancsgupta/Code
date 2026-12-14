import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import SnippetCard from '../components/SnippetCard';
import { Loader2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const FavoritesPage = () => {
  const { user } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get('/api/auth/profile');
        setFavorites(data.favorites);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin h-10 w-10 text-indigo-600" /></div>;
  }

  if (error) {
    return <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-100">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto py-6">
      <div className="mb-8 flex items-center">
        <div className="bg-rose-100 p-3 rounded-full mr-4 text-rose-600">
           <Heart size={32} fill="currentColor" />
        </div>
        <div>
           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your Favorites</h1>
           <p className="text-gray-500 mt-1">Snippets you've saved for later.</p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
          <Heart size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-xl text-gray-600 font-medium mb-2">No favorites yet.</p>
          <p className="text-gray-500 mb-6">Start exploring to find snippets you like.</p>
          <Link to="/" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition">
            Explore Snippets
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((snippet) => (
            <SnippetCard key={snippet._id} snippet={snippet} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;

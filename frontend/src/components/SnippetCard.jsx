import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Code } from 'lucide-react';

const SnippetCard = ({ snippet }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-3">
          <Link to={`/snippet/${snippet._id}`} className="block group w-full truncate pr-4">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition truncate">
              {snippet.title}
            </h3>
          </Link>
          <div className="flex items-center space-x-1 text-gray-500 bg-gray-100 px-2 py-1 rounded text-xs">
            <Code size={14} />
            <span className="font-mono uppercase">{snippet.language}</span>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-3 font-mono bg-gray-50 p-3 rounded border border-gray-100">
          {snippet.code}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {snippet.tags.map((tag, idx) => (
            <span key={idx} className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-md font-medium">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex justify-between items-center mt-auto">
        <div className="flex items-center space-x-2">
          {snippet.user && (
            <>
              <img src={snippet.user.avatar} alt={snippet.user.name} className="w-6 h-6 rounded-full" />
              <span className="text-xs font-medium text-gray-600">{snippet.user.name}</span>
            </>
          )}
        </div>
        <div className="flex items-center space-x-1 text-rose-500">
          <Heart size={16} fill="currentColor" />
          <span className="text-xs font-medium">{snippet.favoritesCount || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default SnippetCard;

import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

const SearchFilterBar = ({ onSearch, onFilterLanguage }) => {
  const [keyword, setKeyword] = useState('');
  const [language, setLanguage] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    onFilterLanguage(e.target.value);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
      <form onSubmit={handleSearch} className="flex-grow w-full relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
          placeholder="Search snippets..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </form>

      <div className="flex items-center space-x-2 w-full md:w-auto">
        <Filter className="h-5 w-5 text-gray-500" />
        <select
          value={language}
          onChange={handleLanguageChange}
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg bg-gray-50 border"
        >
          <option value="">All Languages</option>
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
    </div>
  );
};

export default SearchFilterBar;

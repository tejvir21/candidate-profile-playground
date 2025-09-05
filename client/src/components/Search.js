import React, { useState } from 'react';
import '../styles/Search.css';

function Search({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name, skill, or project..."
        value={query}
        onChange={handleChange}
      />
    </div>
  );
}

export default Search;
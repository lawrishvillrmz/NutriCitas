import React, { useState } from 'react';
import '../styles/SearchBar.scss';

const SearchBar = ({ onSearch, placeholder }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder || 'Buscar...'}
      />
      <button type="submit">Buscar</button>
    </form>
  );
};

export default SearchBar;
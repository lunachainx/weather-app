import { useState } from 'react';
import './SearchBar.css';

export function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="도시 이름을 입력하세요"
        disabled={loading}
      />
      <button type="submit" disabled={loading || !city.trim()}>
        {loading ? '검색 중...' : '검색'}
      </button>
    </form>
  );
}

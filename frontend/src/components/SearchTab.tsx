import React, { useState } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';
import { Card } from './Card';

const API_URL = 'http://localhost:5000/api';

export const SearchTab: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/search?query=${encodeURIComponent(query)}`);
      setResults(response.data);
    } catch (error) {
      console.error('Search failed:', error);
      alert('Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in">
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search HackerNews (e.g. React, AI...)"
          style={{ flex: 1 }}
        />
        <button type="submit" disabled={loading}>
          {loading ? (
            'Searching...'
          ) : (
            <>
              <Search size={18} />
              Search
            </>
          )}
        </button>
      </form>

      <div className="card-list">
        {results.map((article) => (
          <Card 
            key={article.id}
            title={article.title}
            url={article.url}
            author={article.author}
            points={article.points}
            comments={article.num_comments}
          />
        ))}
      </div>
    </div>
  );
};

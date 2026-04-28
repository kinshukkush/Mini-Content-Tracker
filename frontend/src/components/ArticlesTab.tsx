import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Filter } from 'lucide-react';
import { Card } from './Card';

const API_URL = 'http://localhost:5000/api';

export const ArticlesTab: React.FC = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  const fetchArticles = async (query = '') => {
    try {
      const url = query ? `${API_URL}/articles?search=${encodeURIComponent(query)}` : `${API_URL}/articles`;
      const response = await axios.get(url);
      setArticles(response.data);
    } catch (error) {
      console.error('Failed to fetch articles:', error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchArticles(search);
  };

  return (
    <div className="animate-in">
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter stored articles by title or author..."
          style={{ flex: 1 }}
        />
        <button type="submit">
          <Filter size={18} />
          Filter
        </button>
      </form>

      <div className="card-list">
        {articles.map((article) => (
          <Card 
            key={article.id}
            title={article.title}
            url={article.url}
            author={article.author}
            points={article.points}
            comments={article.num_comments}
            timestamp={article.fetched_at}
          />
        ))}
      </div>
    </div>
  );
};

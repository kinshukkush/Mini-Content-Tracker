import React, { useState } from 'react';
import { Search, Library, Image as ImageIcon, LayoutDashboard } from 'lucide-react';
import { SearchTab } from './components/SearchTab';
import { ArticlesTab } from './components/ArticlesTab';
import { ImagesTab } from './components/ImagesTab';

function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'articles' | 'images'>('search');

  return (
    <div className="container">
      <h1>
        <LayoutDashboard size={40} />
        Mini Content Tracker
      </h1>
      
      <div className="tabs animate-in">
        <button 
          className={`tab ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          <Search size={18} />
          Search HN
        </button>
        <button 
          className={`tab ${activeTab === 'articles' ? 'active' : ''}`}
          onClick={() => setActiveTab('articles')}
        >
          <Library size={18} />
          Stored Articles
        </button>
        <button 
          className={`tab ${activeTab === 'images' ? 'active' : ''}`}
          onClick={() => setActiveTab('images')}
        >
          <ImageIcon size={18} />
          Images
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'search' && <SearchTab />}
        {activeTab === 'articles' && <ArticlesTab />}
        {activeTab === 'images' && <ImagesTab />}
      </div>
    </div>
  );
}

export default App;

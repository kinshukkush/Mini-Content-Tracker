import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UploadCloud } from 'lucide-react';
import { Card } from './Card';

const API_URL = 'http://localhost:5000/api';

export const ImagesTab: React.FC = () => {
  const [images, setImages] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [tags, setTags] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const fetchImages = async () => {
    try {
      const response = await axios.get(`${API_URL}/images`);
      setImages(response.data);
    } catch (error) {
      console.error('Failed to fetch images:', error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('source', source);
    formData.append('tags', tags);
    formData.append('file', file);

    try {
      await axios.post(`${API_URL}/images`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // Reset form
      setTitle('');
      setSource('');
      setTags('');
      setFile(null);
      // Refresh list
      fetchImages();
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed');
    }
  };

  return (
    <div className="animate-in">
      <div className="form-container">
        <h3>Upload New Image</h3>
        <form onSubmit={handleUpload}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required placeholder="E.g. React Architecture Diagram" />
          </div>
          <div className="form-group">
            <label>Source / Author</label>
            <input type="text" value={source} onChange={e => setSource(e.target.value)} required placeholder="E.g. Excalidraw, Twitter..." />
          </div>
          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input type="text" value={tags} onChange={e => setTags(e.target.value)} placeholder="react, architecture, diagram" />
          </div>
          <div className="form-group">
            <label>Image File</label>
            <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} required accept="image/*" />
          </div>
          <button type="submit" style={{ marginTop: '1rem' }}>
            <UploadCloud size={18} />
            Upload Image
          </button>
        </form>
      </div>

      <div className="card-list">
        {images.map((img) => (
          <Card 
            key={img.id}
            title={img.title}
            author={`Source: ${img.source}`}
            imageUrl={`http://localhost:5000${img.file_path}`}
            tags={img.tags}
            timestamp={img.uploaded_at}
          />
        ))}
      </div>
    </div>
  );
};

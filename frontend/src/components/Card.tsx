import React from 'react';
import { User, Star, MessageCircle, Tag, Clock } from 'lucide-react';

interface CardProps {
  title: string;
  url?: string;
  author?: string;
  points?: number;
  comments?: number;
  imageUrl?: string;
  tags?: string;
  timestamp?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  url,
  author,
  points,
  comments,
  imageUrl,
  tags,
  timestamp
}) => {
  return (
    <div className="card">
      {imageUrl && (
        <div className="card-image-container">
          <img src={imageUrl} alt={title} className="card-image" />
        </div>
      )}
      <h3 className="card-title">
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer">
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <div className="card-meta">
        {author && (
          <div className="meta-item">
            <User size={14} />
            <span>{author}</span>
          </div>
        )}
        {points !== undefined && (
          <div className="meta-item">
            <Star size={14} />
            <span>{points} pts</span>
          </div>
        )}
        {comments !== undefined && (
          <div className="meta-item">
            <MessageCircle size={14} />
            <span>{comments}</span>
          </div>
        )}
        {tags && (
          <div className="meta-item meta-tag">
            <Tag size={14} />
            <span>{tags}</span>
          </div>
        )}
        {timestamp && (
          <div className="meta-item">
            <Clock size={14} />
            <span>{new Date(timestamp).toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </div>
  );
};

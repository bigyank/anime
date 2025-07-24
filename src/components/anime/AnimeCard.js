import React from 'react';
import { Link } from 'react-router-dom';

// AnimeCard component displays a single anime in a card format
function AnimeCard({ anime }) {
  return (
    <div className="anime-card">
      <Link to={`/anime/${anime.mal_id}`}>
        <img 
          src={anime.images.jpg.image_url} 
          alt={anime.title} 
        />
        <div className="anime-card-content">
          <h3 className="anime-title">{anime.title}</h3>
          <div className="anime-info">
            {anime.score && (
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                {anime.score}
              </span>
            )}
            {anime.episodes && (
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                  <line x1="7" y1="2" x2="7" y2="22"></line>
                  <line x1="17" y1="2" x2="17" y2="22"></line>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <line x1="2" y1="7" x2="7" y2="7"></line>
                  <line x1="2" y1="17" x2="7" y2="17"></line>
                  <line x1="17" y1="17" x2="22" y2="17"></line>
                  <line x1="17" y1="7" x2="22" y2="7"></line>
                </svg>
                {anime.episodes} eps
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}

export default AnimeCard; 
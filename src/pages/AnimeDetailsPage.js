import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnimeDetails } from '../services/animeService';

// AnimeDetailsPage component for displaying detailed information about a single anime
function AnimeDetailsPage() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch anime details when component mounts or ID changes
  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        setLoading(true);
        const data = await getAnimeDetails(id);
        setAnime(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch anime details. Please try again later.');
        setLoading(false);
      }
    };

    fetchAnimeDetails();
  }, [id]);

  // Render loading state
  if (loading) {
    return <div className="loading">Loading anime details...</div>;
  }

  // Render error state
  if (error) {
    return <div className="error">{error}</div>;
  }

  // If anime data is not available, show a message
  if (!anime) {
    return <div className="error">Anime not found</div>;
  }

  return (
    <div className="container">
      <Link to="/" className="back-button">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back to Home
      </Link>
      
      <div className="anime-details">
        <div className="anime-details-header">
          <div className="anime-details-image">
            <img 
              src={anime.images.jpg.large_image_url || anime.images.jpg.image_url} 
              alt={anime.title} 
            />
          </div>
          
          <div className="anime-details-info">
            <h1 className="anime-details-title">{anime.title}</h1>
            {anime.title_english && anime.title_english !== anime.title && (
              <h2>{anime.title_english}</h2>
            )}
            
            <div className="anime-details-meta">
              {anime.type && <div>{anime.type}</div>}
              {anime.episodes && <div>{anime.episodes} Episodes</div>}
              {anime.status && <div>{anime.status}</div>}
              {anime.score && <div>Score: {anime.score}</div>}
              {anime.aired?.string && <div>{anime.aired.string}</div>}
            </div>
            
            <div className="anime-details-synopsis">
              <h3>Synopsis</h3>
              <p>{anime.synopsis || 'No synopsis available.'}</p>
            </div>
            
            {anime.genres && anime.genres.length > 0 && (
              <div>
                <h3>Genres</h3>
                <div className="anime-details-meta">
                  {anime.genres.map(genre => (
                    <div key={genre.mal_id}>{genre.name}</div>
                  ))}
                </div>
              </div>
            )}
            
            {anime.studios && anime.studios.length > 0 && (
              <div>
                <h3>Studios</h3>
                <div className="anime-details-meta">
                  {anime.studios.map(studio => (
                    <div key={studio.mal_id}>{studio.name}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimeDetailsPage; 
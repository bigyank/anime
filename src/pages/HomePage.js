import React, { useState, useEffect } from 'react';
import { getTopAnime } from '../services/animeService';
import AnimeCard from '../components/anime/AnimeCard';
import SearchForm from '../components/anime/SearchForm';
import { useNavigate } from 'react-router-dom';

// HomePage component showing top anime and search functionality
function HomePage() {
  const [topAnime, setTopAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch top anime when component mounts
  useEffect(() => {
    const fetchTopAnime = async () => {
      try {
        setLoading(true);
        const data = await getTopAnime();
        setTopAnime(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch top anime. Please try again later.');
        setLoading(false);
      }
    };

    fetchTopAnime();
  }, []);

  // Handle search submission
  const handleSearch = (query) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  // Render loading state
  if (loading) {
    return <div className="loading">Loading top anime...</div>;
  }

  // Render error state
  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="home-intro">
        <h1>Welcome to Anime Explorer</h1>
        <p>Discover your next favorite anime from our curated collection!</p>
        
        <SearchForm onSearch={handleSearch} />
      </div>
      
      <div className="section-header">
        <h2>Top Anime</h2>
      </div>
      
      <div className="anime-grid">
        {topAnime.map(anime => (
          <AnimeCard key={anime.mal_id} anime={anime} />
        ))}
      </div>
    </div>
  );
}

export default HomePage; 
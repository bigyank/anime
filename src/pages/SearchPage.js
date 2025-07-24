import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchAnime } from '../services/animeService';
import AnimeCard from '../components/anime/AnimeCard';
import SearchForm from '../components/anime/SearchForm';

// SearchPage component for searching and displaying anime results
function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Get the query parameter from URL
  const query = searchParams.get('q') || '';

  // Search for anime when query changes
  useEffect(() => {
    const fetchAnime = async () => {
      if (!query) return;
      
      try {
        setLoading(true);
        const data = await searchAnime(query);
        setSearchResults(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch search results. Please try again later.');
        setLoading(false);
      }
    };

    fetchAnime();
  }, [query]);

  // Handle new search
  const handleSearch = (newQuery) => {
    setSearchParams({ q: newQuery });
  };

  return (
    <div className="container">
      <div className="home-intro">
        <h1>Search Anime</h1>
        <p>Find your favorite anime by title, characters, or genre</p>
        
        <SearchForm onSearch={handleSearch} />
      </div>
      
      {loading ? (
        <div className="loading">Searching for anime...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <>
          {query ? (
            <div className="section-header">
              <h2>Results for "{query}"</h2>
            </div>
          ) : (
            <div className="section-header">
              <h2>Enter a search term above</h2>
            </div>
          )}
          
          {searchResults.length > 0 ? (
            <div className="anime-grid">
              {searchResults.map(anime => (
                <AnimeCard key={anime.mal_id} anime={anime} />
              ))}
            </div>
          ) : query ? (
            <div className="no-results">
              <p>No results found for "{query}". Try a different search term.</p>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

export default SearchPage; 
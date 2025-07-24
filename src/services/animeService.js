import axios from 'axios';

// Base URL for Jikan API (MyAnimeList API wrapper)
const API_URL = 'https://api.jikan.moe/v4';

// Function to search anime by query string
export const searchAnime = async (query) => {
  try {
    const response = await axios.get(`${API_URL}/anime`, {
      params: {
        q: query,
        limit: 20,
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error searching anime:', error);
    throw error;
  }
};

// Function to get anime details by ID
export const getAnimeDetails = async (animeId) => {
  try {
    const response = await axios.get(`${API_URL}/anime/${animeId}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching anime details:', error);
    throw error;
  }
};

// Function to get top anime
export const getTopAnime = async () => {
  try {
    const response = await axios.get(`${API_URL}/top/anime`, {
      params: {
        limit: 10,
      }
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching top anime:', error);
    throw error;
  }
}; 
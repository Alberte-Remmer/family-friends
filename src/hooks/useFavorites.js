import { useState } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState({});
  
  const toggleFavorite = (petName) => {
    setFavorites(prev => ({
      ...prev,
      [petName]: !prev[petName]
    }));
  };
  
  const isFavorite = (petName) => {
    return favorites[petName] || false;
  };
  
  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
}
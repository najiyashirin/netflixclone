// src/context/MovieContext.jsx
import { createContext, useContext, useState } from 'react';

const MovieContext = createContext();

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) throw new Error('useMovieContext must be used within MovieProvider');
  return context;
};

export const MovieProvider = ({ children }) => {
  const [currentMovie, setCurrentMovie] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  const playMovie = (movie) => {
    setCurrentMovie(movie);
    setIsFullscreen(true);
  };

  const stopMovie = () => {
    setCurrentMovie(null);
    setIsFullscreen(false);
  };

  const setHoveredMovieId = (id) => {
    setHoveredMovie(id);
  };

  return (
    <MovieContext.Provider
      value={{
        currentMovie,
        isFullscreen,
        hoveredMovie,
        playMovie,
        stopMovie,
        setHoveredMovieId,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

// src/components/MoviePlayer.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useMovieContext } from '../../context/MovieContext';
import { ArrowLeft } from 'lucide-react';

const MoviePlayer = () => {
  const { currentMovie, stopMovie } = useMovieContext();
  const videoRef = useRef(null);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeout = useRef(null);

  useEffect(() => {
    if (videoRef.current && currentMovie) {
      videoRef.current.play().catch(() => {});
    }
  }, [currentMovie]);

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(controlsTimeout.current);
      controlsTimeout.current = setTimeout(() => setShowControls(false), 3000);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(controlsTimeout.current);
    };
  }, []);

  if (!currentMovie) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <video
        ref={videoRef}
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
        controls
        autoPlay
        className="w-full h-full object-contain"
      />
      <button
        onClick={stopMovie}
        className={`absolute top-6 left-6 bg-black/60 text-white px-4 py-2 rounded-lg transition ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ArrowLeft className="inline w-4 h-4 mr-2" /> Back
      </button>
      <h2
        className={`absolute top-6 right-6 bg-black/60 px-4 py-2 rounded-lg text-white transition ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {currentMovie.title || 'Now Playing'}
      </h2>
    </div>
  );
};

export default MoviePlayer;

import React, { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { useMovieContext } from '../../context/MovieContext';
import "./Titlecards.css"; // keep your styling file

const Titlecards = ({ title, category }) => {
  const { playMovie, hoveredMovie, setHoveredMovieId } = useMovieContext();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${category}?api_key=YOUR_API_KEY_HERE`
        );
        const data = await res.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, [category]);

  // handle hover events
  const handleMouseEnter = (id) => {
    setHoveredMovieId(id);
  };

  const handleMouseLeave = () => {
    setHoveredMovieId(null);
  };

  const handleClick = (movie) => {
    playMovie(movie);
  };

  return (
    <div className="container-fluid my-4">
      <h4 className="text-white mb-3">{title}</h4>
      <div className="row g-3">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="col-6 col-sm-4 col-md-3 col-lg-2"
            onMouseEnter={() => handleMouseEnter(movie.id)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(movie)}
            style={{ cursor: "pointer" }}
          >
            <div className="position-relative rounded overflow-hidden">
              {/* Hover preview video */}
              {hoveredMovie === movie.id ? (
                <video
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="w-100 h-100 object-fit-cover"
                  style={{ borderRadius: "8px" }}
                />
              ) : (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                  alt={movie.title}
                  className="w-100 object-fit-cover"
                  style={{
                    borderRadius: "8px",
                    height: "140px",
                    objectFit: "cover",
                  }}
                />
              )}

              {/* dark overlay */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background:
                    hoveredMovie === movie.id
                      ? "linear-gradient(to top, rgba(0,0,0,0.8), transparent)"
                      : "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
                  borderRadius: "8px",
                }}
              />

              {/* play icon */}
              <div
                className="position-absolute top-50 start-50 translate-middle d-flex justify-content-center align-items-center"
                style={{
                  opacity: hoveredMovie === movie.id ? 1 : 0,
                  transition: "opacity 0.3s ease",
                }}
              >
                <div
                  className="d-flex justify-content-center align-items-center bg-danger rounded-circle"
                  style={{ width: "45px", height: "45px" }}
                >
                  <Play className="text-white" size={22} />
                </div>
              </div>
            </div>

            <p className="text-center text-white mt-2 mb-0 fw-semibold small">
              {movie.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Titlecards;

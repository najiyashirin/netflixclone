import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import Titlecards from "../../components/Titlecards/Titlecards";
import Footer from "../../components/Footer/Footer";
import MoviePlayer from "../../components/MoviePlayer/MoviePlayer";

function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null); // full playback
  const [hoveredMovie, setHoveredMovie] = useState(null); // preview

  // handle hover start
  const handleHover = (movie) => {
    setHoveredMovie(movie);
  };

  // handle hover end
  const handleHoverEnd = () => {
    setHoveredMovie(null);
  };

  // handle full-screen playback
  const handlePlayMovie = (movie) => {
    setSelectedMovie(movie);
  };

  // handle return to home
  const handleBack = () => {
    setSelectedMovie(null);
    setHoveredMovie(null);
  };

  return (
    <div className="home bg-black text-white">
      <Navbar />

      {/* if movie is selected -> show full screen player */}
      {selectedMovie ? (
        <div className="movie-player-container position-relative vh-100">
          <MoviePlayer movie={selectedMovie} />
          <button
            className="btn btn-light position-absolute top-0 start-0 m-3 px-3 py-1 bg-opacity-75"
            onClick={handleBack}
            style={{ zIndex: 10 }}
          >
            ⬅ Back
          </button>
        </div>
      ) : (
        <>
          {/* Hero Section */}
          <div className="hero position-relative">
            <img
              src={hero_banner}
              alt="Hero Banner"
              className="img-fluid w-100 hero-banner"
            />

            <div className="hero-caption container position-absolute bottom-0 start-0 text-start pb-5">
              <div className="row">
                <div className="col-lg-6 col-md-8 col-sm-10">
                  <img
                    src={hero_title}
                    alt="Hero Title"
                    className="img-fluid mb-3 hero-title"
                  />

                  <p className="lead">
                    Inspired by real events, this fictional dramatization tells
                    the story of Queen Elizabeth II and the political and
                    personal events that shaped her reign.
                  </p>

                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <button className="btn btn-light d-flex align-items-center px-4 py-2 fw-semibold">
                      <img
                        src={play_icon}
                        alt="Play"
                        className="me-2"
                        width="25"
                      />
                      Play
                    </button>
                    <button className="btn btn-secondary d-flex align-items-center px-4 py-2 fw-semibold bg-opacity-75 border-0">
                      <img
                        src={info_icon}
                        alt="Info"
                        className="me-2"
                        width="25"
                      />
                      More Info
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Movie Rows */}
          <div className="container-fluid px-4 py-4">
            <Titlecards
              title="Blockbuster Movies"
              category="top_rated"
              onHover={handleHover}
              onHoverEnd={handleHoverEnd}
              onPlay={handlePlayMovie}
              hoveredMovie={hoveredMovie}
            />
            <Titlecards
              title="Only on Netflix"
              category="popular"
              onHover={handleHover}
              onHoverEnd={handleHoverEnd}
              onPlay={handlePlayMovie}
              hoveredMovie={hoveredMovie}
            />
            <Titlecards
              title="Upcoming"
              category="upcoming"
              onHover={handleHover}
              onHoverEnd={handleHoverEnd}
              onPlay={handlePlayMovie}
              hoveredMovie={hoveredMovie}
            />
            <Titlecards
              title="Top Picks for You"
              category="now_playing"
              onHover={handleHover}
              onHoverEnd={handleHoverEnd}
              onPlay={handlePlayMovie}
              hoveredMovie={hoveredMovie}
            />
          </div>

          <Footer />
        </>
      )}
    </div>
  );
}

export default Home;

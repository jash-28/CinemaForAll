
import { useState } from "react";
import "./Trailers.css";

/* =====================================
   GET TRAILER IMAGE
===================================== */

function getTrailerImage(trailer) {
  const image =
    trailer.image ||
    trailer.thumbnail ||
    trailer.poster ||
    trailer.imageUrl ||
    trailer.thumbnailUrl ||
    trailer.posterUrl ||
    trailer.backdropUrl ||
    trailer.backdrop ||
    trailer.poster_path;

  if (typeof image === "string") return image;

  return "";
}

/* =====================================
   IMAGE WITH FALLBACK
===================================== */

function TrailerImage({ trailer, className = "" }) {
  const [failed, setFailed] = useState(false);
  const image = getTrailerImage(trailer);

  return (
    <div className={`trailer-image-fallback ${className}`}>
      {image && !failed ? (
        <img
          src={image}
          alt={trailer.title || "Movie trailer"}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="trailer-image-placeholder">
          <span>🎬</span>
        </div>
      )}
    </div>
  );
}

/* =====================================
   MAIN TRAILERS COMPONENT
===================================== */

function Trailers({ trailers = [], onExplore }) {
  const [activeTrailer, setActiveTrailer] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  if (!trailers.length) return null;

  const selected = trailers[activeTrailer] || trailers[0];

  const maxIndex = Math.max(0, trailers.length - 2);

  /* =====================================
     CAROUSEL NAVIGATION
  ===================================== */

  const moveCarousel = (direction) => {
    setCarouselIndex((prev) =>
      Math.max(0, Math.min(prev + direction, maxIndex))
    );
  };

  /* =====================================
     SELECT TRAILER
  ===================================== */

  const selectTrailer = (index) => {
    setActiveTrailer(index);

    // Keep selected trailer visible in carousel
    setCarouselIndex(Math.min(index, maxIndex));
  };

  /* =====================================
     PLAY TRAILER
  ===================================== */

  const playTrailer = () => {
    if (selected.videoUrl) {
      window.open(
        selected.videoUrl,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  /* =====================================
     RENDER
  ===================================== */

  return (
    <section className="trailers-section">

      <div className="trailers-layout">

        {/* =================================
            LEFT SIDEBAR
        ================================= */}

        <div className="trailers-sidebar">

          {/* Heading */}

          <div className="trailers-header">
            <h2>
              <span>▱</span>
              LATEST TRAILERS
            </h2>
          </div>

          {/* Carousel Controls */}

          <div className="trailer-carousel-header">

            <div className="carousel-controls">

              <button
                onClick={() => moveCarousel(-1)}
                disabled={carouselIndex === 0}
                aria-label="Previous trailers"
              >
                ‹
              </button>

              <button
                onClick={() => moveCarousel(1)}
                disabled={carouselIndex >= maxIndex}
                aria-label="Next trailers"
              >
                ›
              </button>

            </div>

            <span>{trailers.length} trailers</span>

          </div>

          {/* Trailer Carousel */}

          <div className="trailer-carousel">

            <div
              className="trailer-carousel-track"
              style={{
                "--carousel-index": carouselIndex
              }}
            >

              {trailers.map((trailer, index) => (

                <button
                  className={`trailer-carousel-card ${
                    activeTrailer === index ? "selected" : ""
                  }`}
                  key={trailer.id || index}
                  onClick={() => selectTrailer(index)}
                >

                  <TrailerImage
                    trailer={trailer}
                    className="carousel-trailer-image"
                  />

                  <div className="carousel-card-overlay">

                    <h3>{trailer.title}</h3>

                    <p>{trailer.genre}</p>

                  </div>

                </button>

              ))}

            </div>

          </div>

          {/* =================================
              NOW TRENDING
          ================================= */}

          <h3 className="trending-heading">
            Now Trending
          </h3>

          <div className="trending-list">

            {trailers.map((trailer, index) => (

              <button
                className={`trending-item ${
                  activeTrailer === index ? "trending-active" : ""
                }`}
                key={trailer.id || index}
                onClick={() => selectTrailer(index)}
              >

                <TrailerImage
                  trailer={trailer}
                  className="trending-thumbnail"
                />

                <div className="trending-details">

                  <h4>{trailer.title}</h4>

                  <p>{trailer.genre}</p>

                </div>

              </button>

            ))}

          </div>

        </div>

        {/* =================================
            RIGHT FEATURED TRAILER
        ================================= */}

        <div className="trailer-feature">

          {/* Featured Image */}

          <div className="trailer-feature-image">

            <TrailerImage
              trailer={selected}
              className="featured-trailer-image"
            />

            <button
              className="trailer-play"
              onClick={playTrailer}
              aria-label="Play trailer"
              disabled={!selected.videoUrl}
            >
              ▶
            </button>

          </div>

          {/* Featured Information */}

          <div className="trailer-feature-content">

            {/* Title and Metadata */}

            <div className="trailer-feature-top">

              <h2>{selected.title}</h2>

              <div className="trailer-meta">

                {selected.duration && (
                  <span>
                    <b>◷</b> {selected.duration}
                  </span>
                )}

                {selected.year && (
                  <span>
                    <b>▣</b> {selected.year}
                  </span>
                )}

              </div>

            </div>

            {/* Genres */}

            <div className="trailer-genres">

              {selected.genre?.split(",").map((genre, index) => (

                <span key={index}>
                  {genre.trim()}
                </span>

              ))}

            </div>

            {/* Description */}

            <p className="trailer-description">
              {selected.description || "Discover more about this movie and its upcoming cinematic experience."}
            </p>

            {/* Discover Movie */}

            <button
              className="discover-movie"
              onClick={onExplore}
            >
              Discover Movie →
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Trailers;

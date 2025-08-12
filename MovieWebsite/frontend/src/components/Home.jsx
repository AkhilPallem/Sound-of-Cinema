import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getMovies } from '../services/mockApi';

function Home() {
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [latestMovies, setLatestMovies] = useState([]);
  useEffect(() => {
    getMovies().then((data) => {
      const sortedByRating = [...data].sort((a, b) => b.imdbRating - a.imdbRating);
      setFeaturedMovies(sortedByRating.slice(0, 4));
      setLatestMovies(data.slice(0, 3));
    });
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-bg" style={{ backgroundImage: `url('/assets/Images/SoundOfCinema.webp')` }}></div>
        <Container>
          <Row>
            <Col lg={8} className="hero-content">
              <h1 className="hero-title">Discover the Magic of Cinema</h1>
              <p className="hero-text">
                Explore thousands of movies, from timeless classics to the latest blockbusters.
                Your cinematic journey begins here.
              </p>
              <Link to="/catalog" className="btn btn-primary btn-lg">
                Browse Movies
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section-padding bg-light">
        <Container>
          <h2 className="section-title mb-4">Featured Movies</h2>
          <Row>
            {featuredMovies.map((movie) => (
              <Col lg={3} md={6} key={movie._id} className="mb-4">
                <Card className="movie-card h-100">
                  <div className="movie-rating">{movie.imdbRating}</div>
                  <Card.Img
                    variant="top"
                    src={movie.poster}
                    alt={movie.title}
                    style={{ height: '380px', objectFit: 'cover' }}
                  />
                  <Card.ImgOverlay>
                    <span className="movie-genre">{movie.genre}</span>
                    <Card.Title className="text-white">{movie.title}</Card.Title>
                    <Link to={`/movie/${movie._id}`} className="btn btn-primary btn-sm mt-2">
                      View Details
                    </Link>
                  </Card.ImgOverlay>
                  <Card.Body>
                    <Card.Title>{movie.title}</Card.Title>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">{movie.genre}</small>
                      <small className="text-primary fw-bold">⭐ {movie.imdbRating}</small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <Link to="/catalog" className="btn btn-outline">
              View All Movies
            </Link>
          </div>
        </Container>
      </section>

    <section className="feature-section bg-light">
      <Container>
        <h2 className="section-title text-center mb-5">Top 50 IMDb Movies of All Time</h2>
        <Row>
          <Col md={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-film"></i>
              </div>
              <h4>Legendary Films</h4>
              <p>Explore a curated list of the top 50 highest-rated movies on IMDb, spanning decades of cinematic excellence.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-star"></i>
              </div>
              <h4>Trusted Ratings</h4>
              <p>Every movie is selected based on IMDb’s global rating system, ensuring credibility and audience approval.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-list"></i>
              </div>
              <h4>Easy Browsing</h4>
              <p>Navigate effortlessly through our clean and engaging interface, designed for movie lovers of all kinds.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    </>
  );
}

export default Home;
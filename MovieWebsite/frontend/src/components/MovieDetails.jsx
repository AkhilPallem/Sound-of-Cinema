import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { getMovieById, addToWatchlist, removeFromWatchlist, getMovies, getWatchlistMovies } from '../services/mockApi';

function MovieDetails({ user }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    getMovieById(id).then((data) => {
      if (data) {
        setMovie(data);
        getMovies().then((movies) => {
          const related = movies
            .filter((m) => m.genre === data.genre && m._id !== data._id)
            .slice(0, 3);
          setRelatedMovies(related);
        });
      } else {
        setMovie(null);
        setRelatedMovies([]);
      }
      setLoading(false);
    });

    if (user) {
      getWatchlistMovies(user.email).then((watchlistMovies) => {
        setIsInWatchlist(watchlistMovies.some((m) => m._id === id));
      });
    }
  }, [id, user]);

  const handleWatchlistToggle = () => {
    if (!user) {
      alert('Please log in to manage your watchlist.');
      return;
    }

    if (isInWatchlist) {
      removeFromWatchlist(user.email, id).then(() => {
        setIsInWatchlist(false);
      });
    } else {
      addToWatchlist(user.email, id).then(() => {
        setIsInWatchlist(true);
      });
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <Container className="my-5 py-5 text-center">
        <h2>Movie Not Found</h2>
        <p>The movie you're looking for doesn't exist.</p>
        <Link to="/catalog" className="btn btn-primary mt-3">
          Back to Catalog
        </Link>
      </Container>
    );
  }

  return (
    <>
      <div
        className="movie-banner"
        style={{
          height: '50vh',
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${movie.poster})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Container>
          <h1 className="text-white display-4 fw-bold">{movie.title}</h1>
          <div className="d-flex align-items-center mt-3">
            <Badge bg="warning" className="me-3 p-2">
              IMDb {movie.imdbRating}
            </Badge>
            <Badge bg="light" text="dark" className="me-3 p-2">
              {movie.genre}
            </Badge>
          </div>
        </Container>
      </div>
      <Container className="py-5">
        <Row>
          <Col lg={4} className="mb-4">
            <div className="movie-detail-img">
              <img src={movie.poster} alt={movie.title} className="img-fluid rounded-3" />
            </div>
            <div className="movie-actions mt-4">
              <Button
                variant={isInWatchlist ? 'success' : 'primary'}
                className="w-100"
                onClick={handleWatchlistToggle}
              >
                {isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </Button>
            </div>
          </Col>
          <Col lg={8}>
            <div className="movie-detail-info">
              <h2 className="movie-detail-title">{movie.title}</h2>
              <div className="mb-4">
                <span className="me-3">
                  <strong>Genre:</strong> {movie.genre}
                </span>
                <span>
                  <strong>Rating:</strong> {movie.imdbRating}/10
                </span>
              </div>
              <h4>Synopsis</h4>
              <p className="movie-detail-synopsis">{movie.synopsis}</p>
              {relatedMovies.length > 0 && (
                <div className="mt-5">
                  <h4>You might also like</h4>
                  <Row className="mt-4">
                    {relatedMovies.map((relatedMovie) => (
                      <Col md={4} key={relatedMovie._id} className="mb-3">
                        <Link to={`/movie/${relatedMovie._id}`} className="text-decoration-none">
                          <div className="related-movie">
                            <img
                              src={relatedMovie.poster}
                              alt={relatedMovie.title}
                              className="img-fluid rounded-3"
                              style={{ height: '200px', objectFit: 'cover', width: '100%' }}
                            />
                            <h6 className="mt-2 text-dark">{relatedMovie.title}</h6>
                          </div>
                        </Link>
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </div>
          </Col>
        </Row>
        <div className="mt-5 pt-4 border-top">
          <Link to="/catalog" className="btn btn-outline">
            <i className="fas fa-arrow-left me-2"></i> Back to Catalog
          </Link>
        </div>
      </Container>
    </>
  );
}

export default MovieDetails;
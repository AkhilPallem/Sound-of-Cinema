import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getWatchlistMovies, removeFromWatchlist } from '../services/mockApi';

function Watchlist({ user }) {
  const [watchlistMovies, setWatchlistMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(true);
      getWatchlistMovies(user.email).then((movies) => {
        setWatchlistMovies(movies);
        setLoading(false);
      });
    } else {
      setWatchlistMovies([]);
      setLoading(false);
    }
  }, [user]);

  const handleRemoveFromWatchlist = (movieId) => {
    removeFromWatchlist(user.email, movieId).then(() => {
      setWatchlistMovies((prev) => prev.filter((movie) => movie._id !== movieId));
    });
  };

  if (!user) {
    return (
      <Container className="my-5 py-5 text-center">
        <Alert variant="warning">
          Please <Link to="/login">log in</Link> to view your watchlist.
        </Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="catalog-banner py-5 bg-dark text-white">
        <Container className="py-5">
          <h1 className="mb-3">My Watchlist</h1>
          <p className="lead">View and manage your saved movies</p>
        </Container>
      </div>
      <section className="catalog-section">
        <Container>
          {watchlistMovies.length === 0 ? (
            <div className="text-center py-5">
              <h3>Your watchlist is empty</h3>
              <p>Add movies from the catalog to your watchlist to see them here.</p>
              <Link to="/catalog" className="btn btn-primary mt-3">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <>
              <p className="mb-4">Showing {watchlistMovies.length} movie(s)</p>
              <Row>
                {watchlistMovies.map((movie) => (
                  <Col lg={3} md={4} sm={6} key={movie._id} className="mb-4">
                    <Card className="movie-card h-100">
                      <div className="movie-rating">{movie.imdbRating}</div>
                      <Card.Img
                        variant="top"
                        src={movie.poster}
                        alt={movie.title}
                        style={{ height: '300px', objectFit: 'cover' }}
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
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="mt-2 w-100"
                          onClick={() => handleRemoveFromWatchlist(movie.id)}
                        >
                          Remove
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Container>
      </section>
    </>
  );
}

export default Watchlist;
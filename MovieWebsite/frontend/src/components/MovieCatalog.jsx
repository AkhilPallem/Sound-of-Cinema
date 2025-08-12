import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Pagination } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getMovies } from '../services/mockApi';

function MovieCatalog() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const moviesPerPage = 10;

  useEffect(() => {
    setIsLoading(true);
    getMovies().then((data) => {
      setMovies(data);
      setFilteredMovies(data);
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    applyFilters();
  }, [genreFilter, ratingFilter]);

  const applyFilters = () => {
    let results = [...movies];
    if (searchTerm.trim()) {
      results = results.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (genreFilter) {
      results = results.filter((movie) => movie.genre.includes(genreFilter));
    }
    if (ratingFilter) {
      const minRating = parseFloat(ratingFilter);
      results = results.filter((movie) => movie.imdbRating >= minRating);
    }
    setFilteredMovies(results);
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    applyFilters();
  };

  const resetFilters = () => {
    setSearchTerm('');
    setGenreFilter('');
    setRatingFilter('');
    setFilteredMovies(movies);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);
  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
  const currentMovies = filteredMovies.slice(indexOfFirstMovie, indexOfLastMovie);

  const pageNumbers = [];
  const maxPageNumbersToShow = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxPageNumbersToShow / 2));
  let endPage = Math.min(totalPages, startPage + maxPageNumbersToShow - 1);
  if (endPage - startPage + 1 < maxPageNumbersToShow) {
    startPage = Math.max(1, endPage - maxPageNumbersToShow + 1);
  }
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <>
      <div className="catalog-banner py-5 bg-dark text-white">
        <Container className="py-5">
          <h1 className="mb-3">Movie Catalog</h1>
          <p className="lead">Browse our collection of the best movies from around the world</p>
        </Container>
      </div>
      <section className="catalog-section">
        <Container>
          <div className="filter-section">
            <Form onSubmit={handleSearch}>
              <Row className="align-items-end">
                <Col lg={4} md={6} className="mb-3">
                  <Form.Group>
                    <Form.Label>Search</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Search by title..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <Form.Group>
                    <Form.Label>Genre</Form.Label>
                    <Form.Select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}>
                      <option value="">All Genres</option>
                      <option value="Action">Action</option>
                      <option value="Drama">Drama</option>
                      <option value="Comedy">Comedy</option>
                      <option value="Sci-Fi">Sci-Fi</option>
                      <option value="Crime">Crime</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={3} md={6} className="mb-3">
                  <Form.Group>
                    <Form.Label>Minimum Rating</Form.Label>
                    <Form.Select value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
                      <option value="">Any Rating</option>
                      <option value="9">9+</option>
                      <option value="8">8+</option>
                      <option value="7">7+</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col lg={2} md={6} className="mb-3 d-flex">
                  <Button type="submit" className="me-2 flex-grow-1">
                    Search
                  </Button>
                  <Button variant="outline-secondary" className="flex-grow-1" onClick={resetFilters}>
                    Reset
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
          {isLoading ? (
            <div className="loading-spinner">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="text-center py-5">
              <h3>No movies found</h3>
              <p>Try changing your search filters or browse our full catalog</p>
              <Button onClick={resetFilters} className="mt-3">
                Show All Movies
              </Button>
            </div>
          ) : (
            <>
              <p className="mb-4">
                Showing {indexOfFirstMovie + 1}-{Math.min(indexOfLastMovie, filteredMovies.length)} of{' '}
                {filteredMovies.length} movies
              </p>
              <Row>
                {currentMovies.map((movie) => (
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
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
              {totalPages > 1 && (
                <Pagination className="justify-content-center mt-5">
                  <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
                  <Pagination.Prev
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  />
                  {pageNumbers.map((number) => (
                    <Pagination.Item
                      key={number}
                      active={number === currentPage}
                      onClick={() => setCurrentPage(number)}
                    >
                      {number}
                    </Pagination.Item>
                  ))}
                  <Pagination.Next
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  />
                  <Pagination.Last
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                  />
                </Pagination>
              )}
            </>
          )}
        </Container>
      </section>
    </>
  );
}

export default MovieCatalog;
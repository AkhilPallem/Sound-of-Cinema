import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <div className="footer-logo">
              <i className="fas fa-film me-2"></i> The Sound of Cinema
            </div>
            <p className="footer-text">
              Discover the magic of cinema with our curated collection of movies.
              From classics to new releases, we've got you covered.
            </p>
          </Col>
          <Col lg={2} md={6} className="mb-4">
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/catalog">Catalog</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/signup">Sign Up</Link></li>
              </ul>
            </div>
          </Col>
          <Col lg={3} md={6} className="mb-4">
            <div className="footer-links">
              <h5>Contact</h5>
              <ul>
                <li><i className="fas fa-envelope me-2"></i> issmale@iastate.edu</li>
                <li><i className="fas fa-envelope me-2"></i>apallem@iastate.edu</li>
                <li><i className="fas fa-map-marker-alt me-2"></i> COMS319</li>
              </ul>
            </div>
          </Col>
        </Row>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} The Sound of Cinema. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
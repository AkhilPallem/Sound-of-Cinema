import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, Button, NavDropdown } from 'react-bootstrap';

function Navbar({ user, onLogout }) { 
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <BootstrapNavbar
      bg="dark"
      variant="dark"
      expand="lg"
      fixed="top"
      className={scrolled ? 'navbar-scrolled' : ''}
    >
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/">
          <i className="fas fa-film me-2"></i>
          The Sound of Cinema
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active' : ''}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/catalog" className={location.pathname === '/catalog' ? 'active' : ''}>
              Catalog
            </Nav.Link>
            <Nav.Link as={Link} to="/watchlist" className={location.pathname === '/watchlist' ? 'active' : ''}>
              Watchlist
            </Nav.Link>
          </Nav>
          <div className="auth-buttons d-flex align-items-center">
            {user ? (
              <NavDropdown
                title={<span style={{ color: '#ffffff' }}>{`Welcome, ${user.email}`}</span>}
                id="user-dropdown"
                className="me-2"
              >
                <NavDropdown.Item onClick={onLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline" className="btn-outline me-2">
                  Login
                </Button>
                <Button as={Link} to="/signup" variant="primary">
                  Signup
                </Button>
              </>
            )}
          </div>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
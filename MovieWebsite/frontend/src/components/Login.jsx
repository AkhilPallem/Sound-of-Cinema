import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, deleteUser } from '../services/mockApi';

function Login({ onLogin }) { 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    loginUser({ email, password })
      .then((response) => {
        onLogin({ email: response.email }); 
        setSuccess('Logged in successfully! Redirecting to home...');
        setTimeout(() => navigate('/'), 2000);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  const handleDelete = () => {
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    deleteUser(email)
      .then(() => {
        setSuccess('Account deleted successfully!');
        setEmail('');
        setPassword('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div className="auth-page py-5 my-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="auth-card">
              <Card.Body>
                <h2 className="auth-title">Welcome Back</h2>
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}
                <Form className="auth-form" onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="password">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <Button type="submit" className="w-100 mb-4" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                  </Button>
                  <Button
                    variant="danger"
                    className="w-100 mb-4"
                    onClick={handleDelete}
                    disabled={loading || !email}
                  >
                    {loading ? 'Deleting...' : 'Delete'}
                  </Button>
                  <p className="text-center mb-0">
                    Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
                  </p>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;
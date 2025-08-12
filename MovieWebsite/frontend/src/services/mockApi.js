import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

export const getMovies = () => axios.get(`${API_URL}/movies`).then((res) => res.data);

export const getMovieById = (id) => axios.get(`${API_URL}/movies/${id}`).then((res) => res.data);

export const signupUser = ({ email, password }) =>
  axios.post(`${API_URL}/users/signup`, { email, password })
    .then((res) => res.data)
    .catch((error) => {
      if (error.response) {
        return Promise.reject({
          message: error.response.data.message || 'Signup failed',
          status: error.response.status
        });
      }
      throw error;
    });

export const loginUser = ({ email, password }) =>
  axios.post(`${API_URL}/users/login`, { email, password })
    .then((res) => res.data)
    .catch((error) => {
      if (error.response) {
        return Promise.reject({
          message: error.response.data.message || 'Login failed',
          status: error.response.status
        });
      }
      throw error;
    });

export const getWatchlistMovies = (email) =>
  axios.get(`${API_URL}/users/watchlist/${email}`).then((res) => res.data);

export const addToWatchlist = (email, movieId) =>
  axios.post(`${API_URL}/users/watchlist/${email}`, { movieId })
    .then((res) => res.data)
    .catch((error) => {
      if (error.response) {
        return Promise.reject({
          message: error.response.data.message || 'Failed to add to watchlist',
          status: error.response.status
        });
      }
      throw error;
    });

export const removeFromWatchlist = (email, movieId) =>
  axios.delete(`${API_URL}/users/watchlist/${email}/${movieId}`)
    .then((res) => res.data)
    .catch((error) => {
      if (error.response) {
        return Promise.reject({
          message: error.response.data.message || 'Failed to remove from watchlist',
          status: error.response.status
        });
      }
      throw error;
    });

export const deleteUser = (email) =>
  axios.delete(`${API_URL}/users/${email}`)
    .then((res) => res.data)
    .catch((error) => {
      if (error.response) {
        return Promise.reject({
          message: error.response.data.message || 'Failed to delete account',
          status: error.response.status
        });
      }
      throw error;
    });
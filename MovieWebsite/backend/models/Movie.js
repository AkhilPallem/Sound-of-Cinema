const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  _id: { type: String },
  title: { type: String, required: true },
  genre: { type: String, required: true },
  imdbRating: { type: Number, required: true },
  synopsis: { type: String, required: true },
  poster: { type: String, required: true },
});

module.exports = mongoose.model('Movie', movieSchema);
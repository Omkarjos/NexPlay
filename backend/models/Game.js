const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  coverImage: { type: String },
  screenshots: [{ type: String }],
  releaseDate: { type: Date },
  genres: [{ type: String }],
  platforms: [{ type: String }],
  rating: { type: Number },
  developer: { type: String },
  publisher: { type: String },
  rawgId: { type: Number, unique: true },
}, { timestamps: true });

module.exports = mongoose.model('Game', gameSchema);
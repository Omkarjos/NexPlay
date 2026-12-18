const express = require('express');
const router = express.Router();
const { games, categories } = require('../data/gamesData');

// GET /api/games/categories
router.get('/categories', (req, res) => {
  res.json({ categories });
});

// GET /api/games/featured
router.get('/featured', (req, res) => {
  const featured = games.filter(g => g.isFeatured);
  res.json({ games: featured });
});

// GET /api/games/trending
router.get('/trending', (req, res) => {
  const trending = games.filter(g => g.isTrending);
  res.json({ games: trending });
});

// GET /api/games/upcoming
router.get('/upcoming', (req, res) => {
  const upcoming = games.filter(g => g.isUpcoming);
  res.json({ games: upcoming });
});

// GET /api/games (with query params: search, genre, sort, limit)
router.get('/', (req, res) => {
  let result = [...games];
  const { search, genre, sort, limit } = req.query;

  if (search) {
    const s = search.toLowerCase();
    result = result.filter(g =>
      g.title.toLowerCase().includes(s) ||
      (g.developer && g.developer.toLowerCase().includes(s)) ||
      (g.description && g.description.toLowerCase().includes(s)) ||
      g.genres.some(gen => gen.toLowerCase().includes(s))
    );
  }

  if (genre && genre !== 'All') {
    const gLower = genre.toLowerCase();
    result = result.filter(g =>
      g.genres.some(gen => gen.toLowerCase() === gLower)
    );
  }

  if (sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'newest') {
    result.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
  }

  if (limit) {
    result = result.slice(0, parseInt(limit, 10));
  }

  res.json({ games: result, total: result.length });
});

// GET /api/games/:id (by id or slug)
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const game = games.find(g => g.id === id || g.slug === id);

  if (!game) {
    return res.status(404).json({ message: 'Game not found' });
  }

  res.json({ game });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { Game, Score, User } = require('../database/models');
const { authenticate } = require('../middleware/auth');
const requireRole = require('../middleware/roles');

router.use(authenticate, requireRole('admin'));

// Special endpoint
router.get('/:id/leaderboard', async (req, res) => {
    const game = await Game.findByPk(req.params.id);

    if (!game) {
        return res.status(404).json({ error: 'Game not found' });
    }

    const topScores = await Score.findAll({
        where: { gameId: game.id },
        order: [['scoreValue', 'DESC']],
        limit: 10,
        include: [{ model: User, attributes: ['username'] }]
    });

    res.json(topScores);
});

// GET /api/games 
router.get('/', async (req, res) => {
    const games = await Game.findAll();
    res.json(games);
});

// GET /api/games/:id 
router.get('/:id', async (req, res) => {
    const game = await Game.findByPk(req.params.id);

    if (game) {
        res.json(game);
    } else {
        res.status(404).json({ error: 'Game not found' });
    }
});

// POST /api/games - Create a new game
router.post('/', requireRole('admin'), async (req, res) => {
    const newGame = await Game.create({
        title: req.body.title,
        genre: req.body.genre,
        createdBy: req.body.createdBy
    });

    res.status(201).json(newGame);
});

// PUT /api/games/:id - Update an existing game
router.put('/:id', requireRole('admin'), async (req, res) => {
    const game = await Game.findByPk(req.params.id);

    if (!game) {
        return res.status(404).json({ error: 'Game not found' });
    }

    await game.update({
        title: req.body.title,
        genre: req.body.genre
    });

    res.json(game);
});

// DELETE /api/games/:id 
router.delete('/:id', requireRole('admin'), async (req, res) => {
    const game = await Game.findByPk(req.params.id);

    if (!game) {
        return res.status(404).json({ error: 'Game not found' });
    }

    await game.destroy();

    res.json({ message: 'Game deleted successfully', game: game });
});

module.exports = router;
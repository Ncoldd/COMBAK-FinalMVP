const express = require('express');
const router = express.Router();
const { Game } = require('../database/models');

// GET /api/games
router.get('/', async (req, res) => {
    const games = await Game.findAll();
    res.json(games);
});

// GET /api/games/:id - Return a specific game by ID
router.get('/:id', async (req, res) => {
    const game = await Game.findByPk(req.params.id);

    if (game) {
        res.json(game);
    } else {
        res.status(404).json({ error: 'Game not found' });
    }
});

// POST /api/games - Create a new game
router.post('/', async (req, res) => {
    const newGame = await Game.create({
        title: req.body.title,
        genre: req.body.genre,
        createdBy: req.body.createdBy
    });

    res.status(201).json(newGame);
});

// PUT /api/games/:id - Update an existing game
router.put('/:id', async (req, res) => {
    const game = await Game.findByPk(req.params.id);

    if (score) {
        res.json(score);
    } else {
        res.status(404).json({ error: 'Score not found' });
    }
});

// POST /api/scores - Create new score
router.post('/', async (req, res) => {
    const newScore = await Score.create({
        scoreValue: req.body.scoreValue,
        userId: req.body.userId,
        gameId: req.body.gameId
    });

    res.status(201).json(newScore);
});

// PUT /api/scores/:id - Update score
router.put('/:id', async (req, res) => {
    const score = await Score.findByPk(req.params.id);

    if (!score) {
        return res.return(404).json({ error: 'Score not found' });
    }

    await score.update({
        scoreValue: req.body.scoreValue
    });

    res.json(score);
});

// DELETE /api/scores/:id 
router.delete('/:id', async (req, res) => {
    const score = await Score.findByPk(req.params.id);

    if (!score) {
        return res.return(404).json({ error: 'Score not found' });
    }

    await score.destroy();
    
    res.json({ message: 'Score deleted successfully', score: score})
});

module.exports = router;
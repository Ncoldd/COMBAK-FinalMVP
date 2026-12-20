const express = require('express');
const router = express.Router();
const { Score } = require('../database/models');
const { authenticate } = require('../middleware/auth');

// Every score route requires a logged-in user
router.use(authenticate);

// GET /api/scores 
router.get('/', async (req, res) => {
    const scores = await Score.findAll();
    res.json(scores);
});

// GET /api/scores/:id
router.get('/:id', async (req, res) => {
    const score = await Score.findByPk(req.params.id);

    if (score) {
        res.json(score);
    } else {
        res.status(404).json({ error: 'Score not found' });
    }
});

// POST /api/scores 
router.post('/', async (req, res) => {
    const newScore = await Score.create({
        scoreValue: req.body.scoreValue,
        userId: req.user.id,
        gameId: req.body.gameId
    });

    res.status(201).json(newScore);
});

// PUT /api/scores/:id
router.put('/:id', async (req, res) => {
    const score = await Score.findByPk(req.params.id);

    if (!score) {
        return res.status(404).json({ error: 'Score not found' });
    }

    if (score.userId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'You can only change your own scores' });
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
        return res.status(404).json({ error: 'Score not found' });
    }

    if (score.userId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'You can only change your own scores' });
    }

    await score.destroy();

    res.json({ message: 'Score deleted successfully', score: score });
});

module.exports = router;
const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { User } = require('../database/models');
const { authenticate } = require('../middleware/auth');
const requireRole = require('../middleware/roles');

// GET /api/users 
// Exclude password
router.get('/', async (req, res) => {
    const users = await User.findAll({ 
        attributes: { exclude: ['password'] } 
    });
    res.json(users);
});

// GET /api/users/:id
router.get('/:id', async (req, res) => {
    const user = await User.findByPk(req.params.id, { 
        attributes: { exclude: ['password'] } 
    });

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// POST /api/users
// router.post('/', async (req, res) => {
//     // Hash password before saving it
//     const hashedPassword = await bcrypt.hash(req.body.password, 10);

//     const newUser = await User.create({
//         username: req.body.username,
//         email: req.body.email,
//         password: hashedPassword,
//         role: req.body.role
//     });

//     res.status(201).json({
//         id: newUser.id,
//         username: newUser.username,
//         email: newUser.email,
//         role: newUser.role
//     });
// });

// PUT /api/users/:id - Update an existing user
router.put('/:id', async (req, res) => {
    const user = await User.findByPk(req.params.id);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    await user.update({
        username: req.body.username,
        email: req.body.email
    });

    res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
    });
});

// DELETE /api/users/:id - Delete a user
router.delete('/:id', async (req, res) => {
    const user = await User.findByPk(req.params.id);

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    await user.destroy();

    res.json({ message: 'User deleted successfully' });
});

module.exports = router;
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { User } = require('../database/models');
const { authenticate, revokedTokens } = require('../middleware/auth');

router.post('/register', async (req, res) => {
    if (!req.body.password) {
        return res.status(400).json({ error: 'Password is required' });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const newUser = await User.create({
        username: req.body.username,
        email: req.body.email,
        password: hashedPassword,
        role: 'player'
    });

    res.status(201).json({
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
    });
});

router.post('/login', async (req, res) => {
    const user = await User.findOne({ where: { email: req.body.email } });

    if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    const validPassword = await bcrypt.compare(req.body.password, user.password);

    if (!validPassword) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
        { 
            id: user.id, 
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1h'
        }   
    );

    res.json({ token: token });
});

router.post('/logout', authenticate, (req, res) => {
    revokedTokens.add(req.token);
    res.json({ message: 'Logged out successfully' });
});

module.exports = router;
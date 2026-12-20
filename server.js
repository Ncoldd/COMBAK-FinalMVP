const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const { db } = require('./database/models');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const gamesRouter = require('./routes/games');
const scoresRouter = require('./routes/scores.js');
const usersRouter = require('./routes/users');
const authRouter = require('./routes/auth');


// Middleware to parse requests
app.use(express.json());

// Middleware to log requests
app.use(logger);

// Router mount
app.use('/api/auth', authRouter);
app.use('/api/games', gamesRouter);
app.use('/api/scores', scoresRouter);
app.use('/api/users', usersRouter);


// Handle nonexistent routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware 
app.use(errorHandler);

// Server run only on non-tests check
if (require.main === module) {
    db.authenticate()
        .then(() => {
            app.listen(port, () => {
                console.log(`API server running at http://localhost:${port}`);
            });
        })
        .catch(error => {
            console.error('Unable to connect to the database:', error);
        });
}

module.exports = app;
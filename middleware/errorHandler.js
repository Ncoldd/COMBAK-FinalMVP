function errorHandler(err, req, res, next) {
    // Missing required fields, bad email, negative score, etc.
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            error: 'Validation failed',
            details: err.errors.map(e => e.message)
        });
    }

    // Duplicate username or email
    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
            error: 'Value already exists',
            details: err.errors.map(e => e.message)
        });
    }

    // userId, gameId, or createdBy that doesn't exist
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({ error: 'Referenced user or game does not exist' });
    }

    // Database could not be reached
    if (err.name === 'SequelizeConnectionError') {
        return res.status(503).json({ error: 'Database connection error' });
    }

    // Request body was not valid JSON
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON in request body' });
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
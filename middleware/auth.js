const jwt = require('jsonwebtoken')

// For logged out tokens
const revokedTokens = new Set();

function authenticate(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No token provided' });
    }

    const token = header.split(' ')[1];

    if (revokedTokens.has(token)) {
        return res.status(401).json({ error: 'Token has been logged out' })
    }

    try {
        // Attach the token data to req
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        req.token = token;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid or expired token' });
    }
}

module.exports = { authenticate, revokedTokens };
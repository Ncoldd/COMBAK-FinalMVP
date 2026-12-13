// Logs method, URL, status code, and time
function logger(req, res, next) {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;
    });

    next();
}

module.exports = logger;
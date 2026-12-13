const { db } = require('./models');

async function setupDatabase() {
    await db.sync({ force: true });
    await db.close();
}

if (require.main === module) {
    setupDatabase();
}


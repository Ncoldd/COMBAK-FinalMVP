const bcrypt = require('bcryptjs')
const { db, User, Game, Score } = require('./models');

async function seedDatabase() {
    // reset the tables so seed can be rerun
    await db.sync({ force: true });

    // One hashedPassword per sample user
    const hashedPassword = await bcrypt.hash('password123', 10);

    // User list, id 1 is for admin
    await User.bulkCreate([
        { username: 'admin', email: 'admin@example.com', password: hashedPassword, role: 'admin' },
        { username: 'Roy', email: 'roy@example.com', password: hashedPassword, role: 'player' },
        { username: 'Bruce', email: 'bruce@example.com', password: hashedPassword, role: 'player' },
        { username: 'Booster', email: 'booster@example.com', password: hashedPassword, role: 'player' },
        { username: 'Kal', email: 'kal@example.com', password: hashedPassword, role: 'player' }
    ]);

    // Create games, all added by the admin (createdBy: 1)
    await Game.bulkCreate([
        { title: 'Kingdom Runner', genre: 'Platformer', createdBy: 1 },
        { title: 'Block Fighter', genre: 'Puzzle', createdBy: 1 },
        { title: 'Blocky', genre: 'Arcade', createdBy: 1 },
        { title: 'Zomboid', genre: 'Survival', createdBy: 1 },
        { title: 'Turbo Snails', genre: 'Racing', createdBy: 1 }
    ]);

    // create scores
    await Score.bulkCreate([
        { scoreValue: 4200, userId: 2, gameId: 1 },
        { scoreValue: 5100, userId: 3, gameId: 1 },
        { scoreValue: 3800, userId: 4, gameId: 1 },
        { scoreValue: 6200, userId: 5, gameId: 1 },
        { scoreValue: 1500, userId: 2, gameId: 2 },
        { scoreValue: 2300, userId: 3, gameId: 2 },
        { scoreValue: 2900, userId: 4, gameId: 2 },
        { scoreValue: 1800, userId: 5, gameId: 2 },
        { scoreValue: 8800, userId: 2, gameId: 3 },
        { scoreValue: 7600, userId: 3, gameId: 3 },
        { scoreValue: 9400, userId: 4, gameId: 3 },
        { scoreValue: 10200, userId: 5, gameId: 3 },
        { scoreValue: 12500, userId: 2, gameId: 4 },
        { scoreValue: 13100, userId: 3, gameId: 4 },
        { scoreValue: 11900, userId: 4, gameId: 4 },
        { scoreValue: 14000, userId: 5, gameId: 4 },
        { scoreValue: 320, userId: 2, gameId: 5 },
        { scoreValue: 450, userId: 3, gameId: 5 },
        { scoreValue: 510, userId: 4, gameId: 5 },
        { scoreValue: 280, userId: 5, gameId: 5 }
    ]);

    console.log('Database seeded successfully.');
    await db.close();
}

seedDatabase();
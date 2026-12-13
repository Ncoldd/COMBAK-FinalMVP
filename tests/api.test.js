// Use a separate database for testing (must be set before requiring the app)
process.env.DB_NAME = 'test.db';

const request = require('supertest');
const app = require('../server');
const { db, User, Game, Score } = require('../database/models');

beforeAll(async () => {
    await db.sync({ force: true });

    await User.create({ username: 'admin', email: 'admin@example.com', password: 'hashed', role: 'admin' });
    await Game.create({ title: 'Space Dodger', genre: 'Arcade', createdBy: 1 });
    await Score.create({ scoreValue: 4200, userId: 1, gameId: 1 });
});

afterAll(async () => {
    await db.close();
});

describe('Games API', () => {
    test('should return game by ID', async () => {
        const response = await request(app).get('/api/games/1');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('title');
    });

    test('should return 404 for nonexistent game', async () => {
        const response = await request(app).get('/api/games/999');

        expect(response.status).toBe(404);
    });
});

describe('Scores API', () => {
    test('should create a new score', async () => {
        const response = await request(app)
            .post('/api/scores')
            .send({ scoreValue: 5100, userId: 1, gameId: 1 });

        expect(response.status).toBe(201);
        expect(response.body.scoreValue).toBe(5100);
    });

    test('should return 400 when creating a score without a value', async () => {
        const response = await request(app)
            .post('/api/scores')
            .send({ userId: 1, gameId: 1 });

        expect(response.status).toBe(400);
    });
});

describe('Users API', () => {
    test('should return all users without passwords', async () => {
        const response = await request(app).get('/api/users');

        expect(response.status).toBe(200);
        expect(response.body[0]).not.toHaveProperty('password');
    });

    test('should return 404 for nonexistent user', async () => {
        const response = await request(app).get('/api/users/999');

        expect(response.status).toBe(404);
    });
});
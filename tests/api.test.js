// Use a separate database for testing
process.env.DB_NAME = 'test.db';
process.env.JWT_SECRET = 'areallylongstring';

const request = require('supertest');
const bcrypt = require('bcryptjs');
const app = require('../server');
const { db, User, Game, Score } = require('../database/models');

let adminToken;
let playerToken;

beforeAll(async () => {
    await db.sync({ force: true });

    const hashedPassword = await bcrypt.hash('password123', 10);

    // User 1 is an admin, user 2 is a player
    await User.create({ username: 'admin', email: 'admin@example.com', password: hashedPassword, role: 'admin' });
    await User.create({ username: 'player1', email: 'player1@example.com', password: hashedPassword, role: 'player' });

    await Game.create({ title: 'Space Dodger', genre: 'Arcade', createdBy: 1 });

    // Score 1 belongs to the player, score 2 belongs to the admin
    await Score.create({ scoreValue: 4200, userId: 2, gameId: 1 });
    await Score.create({ scoreValue: 5000, userId: 1, gameId: 1 });

    const adminLogin = await request(app)
        .post('/api/auth/login')
        .send({ email: 'admin@example.com', password: 'password123' });
    adminToken = adminLogin.body.token;

    const playerLogin = await request(app)
        .post('/api/auth/login')
        .send({ email: 'player1@example.com', password: 'password123' });
    playerToken = playerLogin.body.token;
});

afterAll(async () => {
    await db.close();
});

describe('Authentication', () => {
    test('should register a new user', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({ username: 'newplayer', email: 'newplayer@example.com', password: 'password123' });

        expect(response.status).toBe(201);
        expect(response.body.role).toBe('player');
    });

    test('should login and return a token', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({ email: 'player1@example.com', password: 'password123' });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('token');
    });

    test('should return 401 for a wrong password', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({ email: 'player1@example.com', password: 'wrongpassword' });

        expect(response.status).toBe(401);
    });

    test('should logout and reject the token afterward', async () => {
        const login = await request(app)
            .post('/api/auth/login')
            .send({ email: 'newplayer@example.com', password: 'password123' });
        const token = login.body.token;

        const logout = await request(app)
            .post('/api/auth/logout')
            .set('Authorization', `Bearer ${token}`);
        console.log(logout.body);
        expect(logout.status).toBe(200);

        const after = await request(app)
            .get('/api/games')
            .set('Authorization', `Bearer ${token}`);

        expect(after.status).toBe(401);
    });
});

describe('Authorization', () => {
    test('should return 401 when no token is sent', async () => {
        const response = await request(app).get('/api/games');

        expect(response.status).toBe(401);
    });

    test('should return 403 when a player creates a game', async () => {
        const response = await request(app)
            .post('/api/games')
            .set('Authorization', `Bearer ${playerToken}`)
            .send({ title: 'Block Blast', genre: 'Puzzle', createdBy: 2 });

        expect(response.status).toBe(403);
    });

    test('should let an admin create a game', async () => {
        const response = await request(app)
            .post('/api/games')
            .set('Authorization', `Bearer ${adminToken}`)
            .send({ title: 'Block Blast', genre: 'Puzzle', createdBy: 1 });

        expect(response.status).toBe(201);
    });

    test('should return 403 when a player updates another player score', async () => {
        const response = await request(app)
            .put('/api/scores/2')
            .set('Authorization', `Bearer ${playerToken}`)
            .send({ scoreValue: 1 });

        expect(response.status).toBe(403);
    });

    test('should let a player update their own score', async () => {
        const response = await request(app)
            .put('/api/scores/1')
            .set('Authorization', `Bearer ${playerToken}`)
            .send({ scoreValue: 4300 });

        expect(response.status).toBe(200);
    });
});

describe('Errors', () => {
    test('should return 404 for a nonexistent score', async () => {
        const response = await request(app)
            .get('/api/scores/999')
            .set('Authorization', `Bearer ${playerToken}`);

        expect(response.status).toBe(404);
    });

    test('should return 400 when creating a score without a value', async () => {
        const response = await request(app)
            .post('/api/scores')
            .set('Authorization', `Bearer ${playerToken}`)
            .send({ gameId: 1 });

        expect(response.status).toBe(400);
    });
});
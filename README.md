# Game Leaderboard API

REST API for games, players, and scores. Built with Node.js, Express, and Sequelize with SQLite.

## Setup

```
npm install
```

Create a `.env` file:
```
DB_NAME=leaderboard.db
```

```
npm run setup   # create tables
npm run seed    # add sample data
npm start       # runs at http://localhost:3000
npm test        # run tests
```

## Endpoints

Same five routes for each of `games`, `scores`, and `users`:

| Method | URL | Body | Response |
|--------|-----|------|----------|
| GET | /api/{resource} | none | 200, array |
| GET | /api/{resource}/:id | none | 200, item, or 404 |
| POST | /api/{resource} | fields below | 201, new item, or 400 |
| PUT | /api/{resource}/:id | fields below | 200, updated item, or 404 |
| DELETE | /api/{resource}/:id | none | 200, message, or 404 |

Body fields:
- **games:** title, genre, createdBy
- **scores:** scoreValue, userId, gameId
- **users:** username, email, password, role

Responses are JSON. Errors look like `{ "error": "Game not found" }`.
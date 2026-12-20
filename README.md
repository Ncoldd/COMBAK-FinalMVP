# Game Leaderboard API

REST API for games, players, and scores with JWT authentication and role-based access. Built with Node.js, Express, and Sequelize with SQLite.

Deployed API: https://combak-finalmvp.onrender.com

Postman docs: https://documenter.getpostman.com/view/60222443/2sBYPzUpry

## Setup

```
npm install
```

Create a `.env` file:
```
DB_NAME=file.db
JWT_SECRET=random-string
```

```
npm run setup   # create tables
npm run seed    # add sample data
npm start       # runs at http://localhost:3000
npm test        # run tests
```

## Authentication

- `POST /api/auth/register` (username, email, password) creates a player account.
- `POST /api/auth/login` (email, password) returns `{ "token": "..." }`.
- Send the token on every other request: `Authorization: Bearer <token>`.
- `POST /api/auth/logout` invalidates the current token.

Seeded accounts (password `password123`): `admin@example.com` (admin), `pete@example.com` (player).

## Roles

- **player:** view games and scores, submit scores, update or delete only their own scores
- **admin:** everything a player can do, plus create, update, and delete games, update or delete any score, and manage users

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
- **scores:** scoreValue, gameId
- **users:** username, email

Extra endpoint: `GET /api/games/:id/leaderboard` returns the top 10 scores for a game (404 if the game doesn't exist).

All routes except register and login require a token (401 without one). Access:
- **games:** anyone logged in can GET, only admins can POST, PUT, DELETE (403 otherwise)
- **scores:** anyone logged in can GET and POST, only the owner or an admin can PUT and DELETE (403 otherwise)
- **users:** admins only

Responses are JSON. Errors look like `{ "error": "Game not found" }`.
const db = require('../database');
const User = require('./User');
const Game = require('./Game');
const Score = require('./Score');

// Relationships
User.hasMany(Score, { foreignKey: 'userId' });
Score.belongsTo(User, { foreignKey: 'userId' });

Game.hasMany(Score, { foreignKey: 'gameId' });
Score.belongsTo(Game, { foreignKey: 'gameId' });

User.hasMany(Game, { foreignKey: 'createdBy' });
Game.belongsTo(User, { foreignKey: 'createdBy' });

module.exports = { db, User, Game, Score };
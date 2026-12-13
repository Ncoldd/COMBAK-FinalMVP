const { DataTypes } = require('sequelize');
const db = require('../database');

const Game = db.define('Game', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    genre: {
        type: DataTypes.STRING
    }
});

module.exports = Game;
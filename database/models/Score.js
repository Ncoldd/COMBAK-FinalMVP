const { DataTypes } = require('sequelize');
const db = require('../database');

const Score = db.define('Score', {
    scoreValue: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 0 }
    }
});

module.exports = Score;
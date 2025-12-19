const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const BattleHistory = sequelize.define('BattleHistory', {
  girlName: {
    type: DataTypes.STRING
  },
  boyName: {
    type: DataTypes.STRING
  },
  winner: {
    type: DataTypes.STRING
  }
})

module.exports = BattleHistory

const sequelize = require('../config/database')

const CharacterModel = require('./CharacterModel')
const BattleHistory = require('./BattleHistory')

// RELASI DATABASE
CharacterModel.hasMany(BattleHistory)
BattleHistory.belongsTo(CharacterModel)

module.exports = {
  sequelize,
  CharacterModel,
  BattleHistory
}

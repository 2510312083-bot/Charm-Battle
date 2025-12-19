const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const CharacterModel = sequelize.define('Character', {
  name: DataTypes.STRING,
  type: DataTypes.STRING
})

module.exports = CharacterModel

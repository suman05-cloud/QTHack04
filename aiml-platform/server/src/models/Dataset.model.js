const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Dataset = sequelize.define('Dataset', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  file_path: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  size: {
    type: DataTypes.BIGINT, // in bytes
  },
  rows: {
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: true,
});

module.exports = Dataset;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const MLModel = sequelize.define('MLModel', {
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
  description: {
    type: DataTypes.TEXT,
  },
  type: {
    type: DataTypes.STRING, // classification, regression, etc.
    defaultValue: 'classification',
  },
  status: {
    type: DataTypes.ENUM('idle', 'training', 'ready', 'failed'),
    defaultValue: 'idle',
  },
  version: {
    type: DataTypes.STRING,
    defaultValue: 'v1.0.0',
  },
  accuracy: {
    type: DataTypes.FLOAT,
  },
  loss: {
    type: DataTypes.FLOAT,
  },
  artifact_path: {
    type: DataTypes.STRING,
  },
}, {
  timestamps: true,
});

module.exports = MLModel;

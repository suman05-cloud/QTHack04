const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Job = sequelize.define('Job', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  modelId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('train', 'evaluate', 'infer'),
    defaultValue: 'train',
  },
  status: {
    type: DataTypes.ENUM('pending', 'running', 'completed', 'failed'),
    defaultValue: 'pending',
  },
  progress: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  logs: {
    type: DataTypes.TEXT,
    defaultValue: '',
  },
  started_at: {
    type: DataTypes.DATE,
  },
  finished_at: {
    type: DataTypes.DATE,
  },
}, {
  timestamps: true,
  createdAt: true,
});

module.exports = Job;

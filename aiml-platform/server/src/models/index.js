const User = require('./User.model');
const MLModel = require('./MLModel.model');
const Dataset = require('./Dataset.model');
const Job = require('./Job.model');

// Associations
User.hasMany(MLModel, { foreignKey: 'userId' });
MLModel.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Dataset, { foreignKey: 'userId' });
Dataset.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Job, { foreignKey: 'userId' });
Job.belongsTo(User, { foreignKey: 'userId' });

MLModel.hasMany(Job, { foreignKey: 'modelId' });
Job.belongsTo(MLModel, { foreignKey: 'modelId' });

module.exports = {
  User,
  MLModel,
  Dataset,
  Job,
};

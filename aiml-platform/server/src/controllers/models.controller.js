const { MLModel } = require('../models');
const queueService = require('../services/queue.service');

const list = async (req, res) => {
  try {
    const models = await MLModel.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, data: models, message: 'Models fetched' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const model = await MLModel.create({
      ...req.body,
      userId: req.user.id,
    });
    res.status(201).json({ success: true, data: model, message: 'Model created' });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

const getOne = async (req, res) => {
  try {
    const model = await MLModel.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!model) return res.status(404).json({ success: false, error: 'Model not found' });
    res.json({ success: true, data: model });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const [updated] = await MLModel.update(req.body, {
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!updated) return res.status(404).json({ success: false, error: 'Model not found' });
    res.json({ success: true, message: 'Model updated' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const deleted = await MLModel.destroy({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!deleted) return res.status(404).json({ success: false, error: 'Model not found' });
    res.json({ success: true, message: 'Model deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const train = async (req, res) => {
  try {
    const model = await MLModel.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!model) return res.status(404).json({ success: false, error: 'Model not found' });

    const { dbJob } = await queueService.addTrainingJob(model.id, req.user.id, req.body.datasetId);
    
    res.json({
      success: true,
      data: dbJob,
      message: 'Training job queued (WebSocket will notify of progress)',
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { list, create, getOne, update, remove, train };

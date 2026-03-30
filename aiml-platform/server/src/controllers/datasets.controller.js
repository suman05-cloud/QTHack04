const { Dataset } = require('../models');
const storageService = require('../services/storage.service');

const list = async (req, res) => {
  try {
    const datasets = await Dataset.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: datasets,
      message: 'Datasets fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const upload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded',
      });
    }

    const { path, size } = await storageService.uploadToStorage(req.file.buffer, req.file.originalname);

    const dataset = await Dataset.create({
      userId: req.user.id,
      name: req.body.name || req.file.originalname,
      file_path: path,
      size: size || req.file.size,
      rows: req.body.rows || 0,
    });

    res.status(201).json({
      success: true,
      data: dataset,
      message: 'Dataset uploaded successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const dataset = await Dataset.findOne({
      where: { id, userId: req.user.id },
    });

    if (!dataset) {
      return res.status(404).json({
        success: false,
        error: 'Dataset not found',
      });
    }

    await dataset.destroy();

    res.json({
      success: true,
      message: 'Dataset deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  list,
  upload,
  remove,
};

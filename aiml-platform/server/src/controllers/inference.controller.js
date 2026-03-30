const { MLModel } = require('../models');

const predict = async (req, res) => {
  try {
    const { modelId, inputs } = req.body;
    const model = await MLModel.findOne({
      where: { id: modelId, userId: req.user.id },
    });

    if (!model) {
      return res.status(404).json({ success: false, error: 'Model not found' });
    }

    if (model.status !== 'ready') {
      return res.status(400).json({ success: false, error: 'Model is not ready for inference' });
    }

    // Call ML Worker in Step 7
    // const result = await mlService.predict(model.id, inputs);

    res.json({
      success: true,
      data: {
        prediction: Math.random() > 0.5 ? 'Class A' : 'Class B',
        confidence: Math.random().toFixed(2),
        latency: '15ms',
      },
      message: 'Prediction successful (Simulated for now)',
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  predict,
};

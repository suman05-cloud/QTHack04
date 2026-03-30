const axios = require('axios');
const config = require('../config/env');

const mlWorkerBaseUrl = config.ML_WORKER_URL;

const train = async (modelId, datasetId) => {
  try {
    const response = await axios.post(`${mlWorkerBaseUrl}/train`, {
      model_id: modelId,
      dataset_id: datasetId,
      params: { type: 'classification' }
    });
    return response.data;
  } catch (error) {
    console.error('ML Worker (Train) Error:', error.message);
    throw new Error('Failed to communicate with ML worker for training');
  }
};

const predict = async (modelId, inputs) => {
  try {
    const response = await axios.post(`${mlWorkerBaseUrl}/predict`, {
      model_id: modelId,
      inputs: inputs || []
    });
    return response.data;
  } catch (error) {
    console.error('ML Worker (Predict) Error:', error.message);
    throw new Error('Failed to communicate with ML worker for inference');
  }
};

module.exports = {
  train,
  predict,
};

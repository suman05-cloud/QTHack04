import axios from 'axios';

const listModels = async (token) => {
  const response = await axios.get('/api/models', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

const createModel = async (token, modelData) => {
  const response = await axios.post('/api/models', modelData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

const getModel = async (token, id) => {
  const response = await axios.get(`/api/models/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

const trainModel = async (token, id, datasetId) => {
  const response = await axios.post(`/api/models/${id}/train`, { datasetId }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export { listModels, createModel, getModel, trainModel };

import axios from 'axios';

const predict = async (token, modelId, inputs) => {
  const response = await axios.post('/api/inference/predict', { modelId, inputs }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export { predict };

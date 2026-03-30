import axios from 'axios';

const listDatasets = async (token) => {
  const response = await axios.get('/api/datasets', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

const uploadDataset = async (token, formData) => {
  const response = await axios.post('/api/datasets/upload', formData, {
    headers: { 
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

const deleteDataset = async (token, id) => {
  const response = await axios.delete(`/api/datasets/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export { listDatasets, uploadDataset, deleteDataset };

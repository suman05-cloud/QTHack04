import { create } from 'zustand';
import axios from 'axios';

const useModelStore = create((set, get) => ({
  models: [],
  loading: false,
  error: null,
  
  fetchModels: async () => {
    set({ loading: true });
    try {
      const response = await axios.get('/api/models');
      set({ models: response.data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  
  createModel: async (modelData) => {
    try {
      const response = await axios.post('/api/models', modelData);
      set({ models: [response.data.data, ...get().models] });
      return response.data.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  trainModel: async (modelId, datasetId) => {
    try {
      const response = await axios.post(`/api/models/${modelId}/train`, { datasetId });
      return response.data.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  }
}));

export { useModelStore };

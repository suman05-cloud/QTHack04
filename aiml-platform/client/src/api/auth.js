import axios from 'axios';

const login = async (email, password) => {
  const response = await axios.post('/api/auth/login', { email, password });
  return response.data;
};

const register = async (email, password) => {
  const response = await axios.post('/api/auth/register', { email, password });
  return response.data;
};

const getProfile = async (token) => {
  const response = await axios.get('/api/auth/profile', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export { login, register, getProfile };

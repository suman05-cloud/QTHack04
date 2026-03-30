const jwt = require('jsonwebtoken');
const { User } = require('../models');
const config = require('../config/env');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN }
  );
};

const register = async (userData) => {
  const existingUser = await User.findOne({ where: { email: userData.email } });
  if (existingUser) {
    throw new Error('User already exists');
  }

  const user = await User.create(userData);
  const token = generateToken(user);

  return { user, token };
};

const login = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isValid = await user.validPassword(password);
  if (!isValid) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken(user);

  return { user, token };
};

const getProfile = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: { exclude: ['password'] }
  });
  return user;
};

module.exports = {
  register,
  login,
  getProfile,
};

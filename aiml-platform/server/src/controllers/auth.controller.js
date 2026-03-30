const authService = require('../services/auth.service');

const register = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.register({ email, password });

    res.status(201).json({
      success: true,
      data: {
        user: { id: user.id, email: user.email, role: user.role, api_key: user.api_key },
        token,
      },
      message: 'User registered successfully',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);

    res.json({
      success: true,
      data: {
        user: { id: user.id, email: user.email, role: user.role, api_key: user.api_key },
        token,
      },
      message: 'Login successful',
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      error: error.message,
    });
  }
};

const profile = async (req, res) => {
  try {
    const user = await authService.getProfile(req.user.id);
    res.json({
      success: true,
      data: user,
      message: 'User profile fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  profile,
};

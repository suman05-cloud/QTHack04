const express = require('express');
const inferenceController = require('../controllers/inference.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/predict', inferenceController.predict);

module.exports = router;

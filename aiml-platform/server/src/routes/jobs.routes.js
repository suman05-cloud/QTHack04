const express = require('express');
const jobsController = require('../controllers/jobs.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', jobsController.list);
router.get('/:id', jobsController.getOne);

module.exports = router;

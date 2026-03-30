const express = require('express');
const modelsController = require('../controllers/models.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', modelsController.list);
router.post('/', modelsController.create);
router.get('/:id', modelsController.getOne);
router.put('/:id', modelsController.update);
router.delete('/:id', modelsController.remove);
router.post('/:id/train', modelsController.train);

module.exports = router;

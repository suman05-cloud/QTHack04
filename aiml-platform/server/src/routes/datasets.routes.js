const express = require('express');
const datasetsController = require('../controllers/datasets.controller');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', datasetsController.list);
router.post('/upload', upload.single('file'), datasetsController.upload);
router.delete('/:id', datasetsController.remove);

module.exports = router;

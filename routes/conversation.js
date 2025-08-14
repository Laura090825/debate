import express from 'express';
import {
  getHistory,
  generateDreamerResponse,
  generateRealistResponse,
  clearHistory
} from '../controllers/conversationController.js';

const router = express.Router();

router.get('/', getHistory);

router.post('/dreamer', generateDreamerResponse);

router.post('/realist', generateRealistResponse);

router.delete('/clear', clearHistory);

export default router;

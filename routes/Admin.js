import express from 'express';
const router = express.Router();
import authMiddleware from '../middleware/authMiddleware.js';   
import isAdminMiddleware from '../middleware/adminMiddleware.js';
router.get('/welcome', authMiddleware, isAdminMiddleware, (req, res) => {
  res.send('Welcome to the Admin Page!');
});

export default router;
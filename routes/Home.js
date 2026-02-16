import express from 'express';
const router = express.Router();
import authMiddleware from '../middleware/authMiddleware.js';
router.get('/welcome', authMiddleware, (req, res) => {
    const {id, role} = req.user;
  res.send(`Welcome to the Home Page! User ID: ${id}, Role: ${role}`);
});

export default router;
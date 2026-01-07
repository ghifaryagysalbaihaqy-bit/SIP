import express from 'express';
import { verifyToken } from '../auth.js';
import { findUserById } from '../database.js';

const router = express.Router();

// Middleware untuk verifikasi token
export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token tidak ditemukan'
    });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({
      success: false,
      message: 'Token tidak valid atau sudah expired'
    });
  }

  req.user = decoded;
  next();
}

// GET /api/users/profile
router.get('/profile', authenticateToken, (req, res) => {
  const user = findUserById(req.user.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User tidak ditemukan'
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name
    }
  });
});

// GET /api/users/verify
router.get('/verify', authenticateToken, (req, res) => {
  res.json({
    success: true,
    message: 'Token valid',
    user: req.user
  });
});

export default router;

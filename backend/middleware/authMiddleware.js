import jwt from 'jsonwebtoken';
import { JWT_CONFIG } from '../config/jwt.js';
import { DataStore } from '../models/dataStore.js';

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access token missing or invalid' });
  }

  try {
    const decoded = jwt.verify(token, JWT_CONFIG.secret);
    const user = await DataStore.getUserById(decoded.id);

    if (!user || user.status === 'banned') {
      return res.status(403).json({ success: false, message: 'Account is deactivated or banned' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token', error: error.message });
  }
};

export const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_CONFIG.secret);
      const user = await DataStore.getUserById(decoded.id);
      if (user && user.status !== 'banned') {
        req.user = user;
      }
    } catch (e) {
      // Ignore token errors for optional auth
    }
  }
  next();
};

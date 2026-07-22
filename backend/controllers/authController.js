import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { JWT_CONFIG } from '../config/jwt.js';
import { DataStore } from '../models/dataStore.js';

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    JWT_CONFIG.secret,
    { expiresIn: JWT_CONFIG.expiresIn }
  );
};

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, role = 'reader', bio, avatar } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }

    const existingUser = await DataStore.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const defaultAvatar = avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;

    const user = await DataStore.createUser({
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: ['reader', 'author', 'admin'].includes(role) ? role : 'reader',
      bio: bio || '',
      avatar: defaultAvatar
    });

    const token = generateToken(user);
    const { passwordHash: _, ...safeUser } = user;

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token,
      user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await DataStore.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (user.status === 'banned') {
      return res.status(403).json({ success: false, message: 'Your account has been suspended by administrator.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user);
    const { passwordHash: _, ...safeUser } = user;

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

export const googleAuth = async (req, res, next) => {
  try {
    const { email, name, avatar, googleId } = req.body;

    if (!email || !name) {
      return res.status(400).json({ success: false, message: 'Google payload incomplete' });
    }

    let user = await DataStore.getUserByEmail(email);
    if (!user) {
      user = await DataStore.createUser({
        name,
        email: email.toLowerCase(),
        passwordHash: await bcrypt.hash(`google_${googleId || Date.now()}`, 10),
        role: 'reader',
        avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
        bio: 'Signed in via Google Authentication.'
      });
    }

    const token = generateToken(user);
    const { passwordHash: _, ...safeUser } = user;

    res.json({
      success: true,
      message: 'Google Authentication successful',
      token,
      user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await DataStore.getUserByEmail(email);
    if (!user) {
      return res.status(44).json({ success: false, message: 'If that email exists, a password reset link has been dispatched.' });
    }
    res.json({ success: true, message: 'Password reset link dispatched to email.' });
  } catch (error) {
    next(error);
  }
};

export const getProfile = (req, res) => {
  const { passwordHash: _, ...safeUser } = req.user;
  res.json({ success: true, user: safeUser });
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, avatar, role } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (bio !== undefined) updates.bio = bio;
    if (avatar) updates.avatar = avatar;
    if (role && req.user.role === 'admin') updates.role = role;

    const updatedUser = await DataStore.updateUser(req.user.id, updates);
    const { passwordHash: _, ...safeUser } = updatedUser;

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

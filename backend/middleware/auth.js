import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// -----------------------------
// Helper: Verify token and return user
// -----------------------------
const verifyTokenAndGetUser = async (req) => {
  const header = req.header('Authorization') || '';
  const token = header.replace('Bearer ', '').trim();

  if (!token) {
    throw new Error('No token');
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.userId).select('-password');

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

// -----------------------------
// Normal User Auth Middleware
// -----------------------------
export const auth = async (req, res, next) => {
  try {
    const user = await verifyTokenAndGetUser(req);
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized: Invalid or missing token' });
  }
};

// -----------------------------
// Admin Auth Middleware
// -----------------------------
export const adminAuth = async (req, res, next) => {
  try {
    const user = await verifyTokenAndGetUser(req);

    if (!user.isAdmin) {
      return res.status(403).json({ message: 'Access denied: Admin only' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized: Invalid or missing token' });
  }
};

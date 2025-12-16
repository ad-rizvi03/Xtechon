const express = require('express');
const AuthUser = require('../models/Auth');
const User = require('../models/User');
const { generateToken } = require('../lib/auth');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body || {};
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    const existing = await AuthUser.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const authUser = await AuthUser.create({ email, password, name });

    // Create wallet for this user
    await User.create({ customerId: authUser._id.toString() });

    const token = generateToken({ id: authUser._id, email: authUser.email, name: authUser.name });

    res.status(201).json({
      token,
      user: { id: authUser._id, email: authUser.email, name: authUser.name },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const authUser = await AuthUser.findOne({ email });
    if (!authUser) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await authUser.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken({ id: authUser._id, email: authUser.email, name: authUser.name });

    res.json({
      token,
      user: { id: authUser._id, email: authUser.email, name: authUser.name },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;

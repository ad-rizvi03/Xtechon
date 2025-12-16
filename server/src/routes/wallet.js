const express = require('express');
const User = require('../models/User');

const router = express.Router();

// GET /api/wallet/:customerId
router.get('/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;
    let user = await User.findOne({ customerId });
    if (!user) {
      user = await User.create({ customerId });
    }
    res.json({ customerId: user.customerId, walletBalance: user.walletBalance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch wallet' });
  }
});

module.exports = router;

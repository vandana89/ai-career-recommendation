const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

router.get('/profile', protect, (req, res) => {
  res.json({
    message: `Welcome, user ${req.user.id}`,
    role: req.user.role
  });
});

module.exports = router;

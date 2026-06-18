const express = require('express');
const { login } = require('../services/auth.service');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/login', login);
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;


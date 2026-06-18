const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/in', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

router.post('/out', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

router.get('/low-stock', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

module.exports = router;


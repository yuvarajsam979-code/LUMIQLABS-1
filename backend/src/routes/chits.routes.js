const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/plans', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});
router.post('/payments', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

module.exports = router;


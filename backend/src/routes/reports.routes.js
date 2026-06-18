const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/sales', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});
router.get('/purchases', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});
router.get('/stock', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

module.exports = router;


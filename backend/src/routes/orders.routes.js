const express = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});
router.patch('/:id/status', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});
router.get('/', requireAuth, requireRole('admin', 'employee'), (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

module.exports = router;


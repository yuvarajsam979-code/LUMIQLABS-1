const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In this scaffold we only provide a demo login.
// Next step: connect to MongoDB User model and implement RBAC.

async function login(req, res) {
  const { username, password, role } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });

  // Demo user validation:
  // - admin/admin123 => role: admin
  // - employee/emp123 => role: employee
  let userRole;
  if (username === 'admin' && password === 'admin123') userRole = 'admin';
  else if (username === 'employee' && password === 'emp123') userRole = 'employee';
  else userRole = role || null;

  if (!userRole) return res.status(401).json({ message: 'Invalid credentials' });

  const payload = {
    sub: username,
    role: userRole,
    username
  };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRY || '15m'
  });

  // eslint-disable-next-line no-unused-vars
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET || process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRY || '30d'
  });

  return res.json({ accessToken, user: payload });
}

module.exports = { login };


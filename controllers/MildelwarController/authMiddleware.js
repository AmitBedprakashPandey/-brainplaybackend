const jwt = require('jsonwebtoken');
const BlacklistedToken = require('../../Model/BlacklistedToken');

exports.verifyToken = async (req, res, next) => {
  try {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });

    // Check blacklist
    const blacklisted = await BlacklistedToken.findOne({ token });
    if (blacklisted) {
      return res.status(403).json({ error: 'Token has been revoked. Please login again.' });
    }

    // Verify JWT
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.status(403).json({ error: 'Invalid or expired token' });
      req.user = decoded;
      req.token = token; // Store token for logout
      next();
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

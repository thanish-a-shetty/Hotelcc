const jwt = require('jsonwebtoken')
const { getJwtSecret } = require('../config/jwt')

require('dotenv').config()

function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header' })
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret())
    req.user = { userId: decoded.userId, email: decoded.email }
    return next()
  } catch (_err) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

module.exports = { requireAuth }


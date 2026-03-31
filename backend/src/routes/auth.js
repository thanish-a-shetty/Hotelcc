const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { query } = require('../db')
const { getJwtSecret } = require('../config/jwt')

const authRouter = express.Router()

authRouter.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body || {}

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'name, email, and password are required' })
    }

    const normalizedEmail = String(email).toLowerCase().trim()
    const existing = await query('SELECT id FROM users WHERE email = $1', [normalizedEmail])
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Email already in use' })
    }

    const hashed = await bcrypt.hash(String(password), 10)

    const insertRes = await query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [String(name), normalizedEmail, hashed],
    )

    const user = insertRes.rows[0]
    return res.status(201).json({ user })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return res.status(500).json({ error: 'Failed to sign up' })
  }
})

authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' })

    const normalizedEmail = String(email).toLowerCase().trim()

    const result = await query('SELECT id, email, password FROM users WHERE email = $1', [
      normalizedEmail,
    ])

    if (result.rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' })

    const user = result.rows[0]
    const matches = await bcrypt.compare(String(password), user.password)
    if (!matches) return res.status(401).json({ error: 'Invalid credentials' })

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
    )

    return res.json({ token })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return res.status(500).json({ error: 'Failed to login' })
  }
})

module.exports = { authRouter }


const express = require('express')
const cors = require('cors')
require('dotenv').config()

const { hotelsRouter } = require('./routes/hotels')
const { authRouter } = require('./routes/auth')
const { bookingRouter } = require('./routes/booking')
const { meRouter } = require('./routes/me')

const app = express()

app.use(express.json())

const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'
app.use(
  cors({
    origin: corsOrigin,
  }),
)

app.get('/health', (_req, res) => {
  res.status(200).send('OK')
})

app.use('/hotels', hotelsRouter)
app.use(authRouter) // mounts /signup and /login
app.use(bookingRouter) // mounts /booking
app.use(meRouter) // mounts /my-bookings

// Basic centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

module.exports = { app }


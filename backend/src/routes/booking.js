const express = require('express')
const { query } = require('../db')
const { requireAuth } = require('../middleware/auth')

const bookingRouter = express.Router()

function parseDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return null
  // Convert to YYYY-MM-DD in local timezone
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

bookingRouter.post('/booking', requireAuth, async (req, res) => {
  try {
    const { hotel_id, check_in, check_out } = req.body || {}

    const hotelId = Number(hotel_id)
    const checkIn = parseDate(check_in)
    const checkOut = parseDate(check_out)

    if (!hotelId || !checkIn || !checkOut) {
      return res.status(400).json({ error: 'hotel_id, check_in, and check_out are required' })
    }

    if (new Date(checkIn).getTime() >= new Date(checkOut).getTime()) {
      return res.status(400).json({ error: 'check_in must be before check_out' })
    }

    // Ensure hotel exists
    const hotelRes = await query('SELECT id FROM hotels WHERE id = $1', [hotelId])
    if (hotelRes.rows.length === 0) return res.status(404).json({ error: 'Hotel not found' })

    const insertRes = await query(
      `INSERT INTO bookings (user_id, hotel_id, check_in, check_out, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, hotel_id, check_in, check_out, status`,
      [req.user.userId, hotelId, checkIn, checkOut, 'confirmed'],
    )

    return res.status(201).json({ booking: insertRes.rows[0] })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return res.status(500).json({ error: 'Failed to create booking' })
  }
})

module.exports = { bookingRouter }


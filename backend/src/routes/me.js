const express = require('express')
const { query } = require('../db')
const { requireAuth } = require('../middleware/auth')

const meRouter = express.Router()

// GET /my-bookings
meRouter.get('/my-bookings', requireAuth, async (req, res) => {
  try {
    const result = await query(
      `SELECT
        b.id,
        b.check_in,
        b.check_out,
        b.status,
        h.id AS hotel_id,
        h.name AS hotel_name,
        h.location AS hotel_location,
        h.price AS hotel_price,
        h.rating AS hotel_rating,
        h.image_url AS hotel_image_url
      FROM bookings b
      JOIN hotels h ON h.id = b.hotel_id
      WHERE b.user_id = $1
      ORDER BY b.check_in DESC`,
      [req.user.userId],
    )

    const bookings = result.rows.map((r) => ({
      id: r.id,
      check_in: r.check_in,
      check_out: r.check_out,
      status: r.status,
      hotel: {
        id: r.hotel_id,
        name: r.hotel_name,
        location: r.hotel_location,
        price: r.hotel_price,
        rating: r.hotel_rating,
        image_url: r.hotel_image_url,
      },
    }))

    return res.json({ bookings })
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err)
    return res.status(500).json({ error: 'Failed to fetch bookings' })
  }
})

module.exports = { meRouter }


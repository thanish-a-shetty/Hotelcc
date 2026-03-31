const express = require('express')
const { query } = require('../db')
const { hotelMedia } = require('../data/hotelMedia')

const hotelsRouter = express.Router()

// GET /hotels
hotelsRouter.get('/', async (req, res) => {
  try {
    const { location, minRating, minPrice, maxPrice, sort } = req.query

    const where = []
    const params = []
    let idx = 1

    if (location) {
      where.push(`location ILIKE '%' || $${idx++} || '%'`)
      params.push(String(location))
    }

    if (minRating) {
      where.push(`rating >= $${idx++}`)
      params.push(Number(minRating))
    }

    if (minPrice) {
      where.push(`price >= $${idx++}`)
      params.push(Number(minPrice))
    }

    if (maxPrice) {
      where.push(`price <= $${idx++}`)
      params.push(Number(maxPrice))
    }

    const sortOption = String(sort || '')

    let orderBy = 'rating DESC'
    if (sortOption === 'price_asc') orderBy = 'price ASC'
    if (sortOption === 'rating_desc') orderBy = 'rating DESC'

    let sql =
      'SELECT id, name, location, price, rating, image_url FROM hotels'

    if (where.length > 0) sql += ` WHERE ${where.join(' AND ')}`
    sql += ` ORDER BY ${orderBy}`

    const result = await query(sql, params)
    return res.json({ hotels: result.rows })
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch hotels' })
  }
})

// GET /hotels/:id
hotelsRouter.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    const result = await query(
      'SELECT id, name, location, price, rating, image_url FROM hotels WHERE id = $1',
      [id],
    )

    if (result.rows.length === 0) return res.status(404).json({ error: 'Hotel not found' })

    const hotel = result.rows[0]

    const media = hotelMedia[hotel.id] || { images: [hotel.image_url], amenities: [] }

    return res.json({
      hotel,
      images: media.images,
      amenities: media.amenities,
    })
  } catch (err) {
    return res.status(500).json({ error: 'Failed to fetch hotel details' })
  }
})

module.exports = { hotelsRouter }


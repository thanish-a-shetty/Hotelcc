import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api'

function parseYmdToUtc(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number)
  if (!y || !m || !d) return NaN
  return Date.UTC(y, m - 1, d)
}

function calcNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0
  const start = parseYmdToUtc(checkIn)
  const end = parseYmdToUtc(checkOut)
  if (Number.isNaN(start) || Number.isNaN(end)) return 0
  const diffDays = Math.round((end - start) / 86400000)
  return diffDays > 0 ? diffDays : 0
}

export default function Booking() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const hotelId = searchParams.get('hotel_id')

  const [hotel, setHotel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || '')
  const [guests, setGuests] = useState(Number(searchParams.get('guests') || 2))

  useEffect(() => {
    let isMounted = true
    async function load() {
      try {
        if (!hotelId) return navigate('/hotels')
        setLoading(true)
        setError('')
        const res = await api.get(`/hotels/${hotelId}`)
        if (!isMounted) return
        setHotel(res.data.hotel)
      } catch (_err) {
        if (!isMounted) return
        setError('Failed to load hotel for booking.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [hotelId])

  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut])
  const totalPrice = useMemo(() => {
    if (!hotel) return 0
    return nights * Number(hotel.price) * Number(guests)
  }, [hotel, nights, guests])

  async function onConfirm() {
    setError('')
    if (!hotel) return
    if (!checkIn || !checkOut) {
      setError('Please select check-in and check-out dates.')
      return
    }
    if (nights <= 0) {
      setError('Check-out must be after check-in.')
      return
    }

    try {
      await api.post('/booking', {
        hotel_id: hotel.id,
        check_in: checkIn,
        check_out: checkOut,
        guests,
        total_price: totalPrice, // UI-calculated; backend stores the booking dates
      })
      navigate('/my-bookings')
    } catch (err) {
      const msg = err?.response?.data?.error
      if (msg) setError(msg)
      else setError('Failed to confirm booking.')
    }
  }

  if (loading) return <div className="container muted">Loading...</div>
  if (error) return <div className="container error">{error}</div>
  if (!hotel) return <div className="container">No hotel selected.</div>

  return (
    <div className="container">
      <div className="pageHeader">
        <h1>Booking</h1>
        <p className="muted">Select dates and confirm your stay.</p>
      </div>

      <section className="bookingGrid">
        <div className="bookingHotelCard">
          <div className="bookingHotelTop">
            <img className="bookingHotelImage" src={hotel.image_url} alt={hotel.name} />
            <div>
              <div className="bookingHotelName">{hotel.name}</div>
              <div className="muted">{hotel.location}</div>
              <div className="bookingHotelMeta">★ {Number(hotel.rating).toFixed(1)}</div>
            </div>
          </div>

          <div className="divider" />

          <div className="bookingForm">
            <div className="field">
              <label className="label">Check-in</label>
              <input className="input" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
            </div>

            <div className="field">
              <label className="label">Check-out</label>
              <input className="input" type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
            </div>

            <div className="field">
              <label className="label">Guests</label>
              <input
                className="input"
                type="number"
                min={1}
                max={10}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value) || 1)}
              />
            </div>
          </div>
        </div>

        <div className="bookingSummaryCard">
          <h2 className="infoTitle">Total</h2>

          <div className="summaryRow">
            <span className="muted">Price</span>
            <span>${Number(hotel.price).toFixed(2)} / night / guest</span>
          </div>
          <div className="summaryRow">
            <span className="muted">Nights</span>
            <span>{nights}</span>
          </div>
          <div className="summaryRow">
            <span className="muted">Guests</span>
            <span>{guests}</span>
          </div>

          <div className="divider" />

          <div className="summaryTotal">
            <span className="muted">Estimated total</span>
            <span>${Number(totalPrice).toFixed(2)}</span>
          </div>

          <button className="btn btnPrimary btnWide" type="button" onClick={onConfirm}>
            Confirm booking
          </button>
          <div className="muted small">
            Your total is calculated on the client. Backend stores your dates and confirmation status.
          </div>
        </div>
      </section>
    </div>
  )
}


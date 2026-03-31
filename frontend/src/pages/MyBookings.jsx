import { useEffect, useState } from 'react'
import { api } from '../api'

export default function MyBookings() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    let isMounted = true
    async function load() {
      try {
        setLoading(true)
        setError('')
        const res = await api.get('/my-bookings')
        if (isMounted) setBookings(res.data.bookings || [])
      } catch (err) {
        if (isMounted) setError('Failed to load your bookings.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    load()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="container">
      <div className="pageHeader">
        <h1>My Bookings</h1>
        <p className="muted">View booking status and your upcoming stays.</p>
      </div>

      {loading ? (
        <div className="muted">Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : bookings.length === 0 ? (
        <div className="muted">You don’t have any bookings yet.</div>
      ) : (
        <div className="bookingsList">
          {bookings.map((b) => (
            <div key={b.id} className="bookingRow">
              <img className="bookingThumb" src={b.hotel.image_url} alt={b.hotel.name} />
              <div className="bookingInfo">
                <div className="bookingTitle">
                  <span>{b.hotel.name}</span>
                  <span className={`statusPill ${b.status}`}>{b.status}</span>
                </div>
                <div className="muted">
                  {b.check_in} to {b.check_out}
                </div>
                <div className="muted">{b.hotel.location}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


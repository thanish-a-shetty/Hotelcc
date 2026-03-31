import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import SearchBar from '../components/SearchBar'
import HotelCard from '../components/HotelCard'

export default function Home() {
  const navigate = useNavigate()
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true
    async function loadFeatured() {
      try {
        setLoading(true)
        setError('')
        const res = await api.get('/hotels', { params: { sort: 'rating_desc' } })
        if (isMounted) setFeatured(res.data.hotels.slice(0, 3))
      } catch (err) {
        if (isMounted) setError('Failed to load featured hotels.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    loadFeatured()
    return () => {
      isMounted = false
    }
  }, [])

  function onSearch({ location, checkIn, checkOut, guests }) {
    const params = new URLSearchParams()
    if (location) params.set('location', location)
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    if (guests) params.set('guests', String(guests))
    navigate(`/hotels?${params.toString()}`)
  }

  return (
    <div className="container">
      <section className="heroSection">
        <div className="heroCopy">
          <h1>Book hotels with confidence</h1>
          <p>Search by location and dates. Confirm in seconds with JWT-authenticated bookings.</p>
        </div>
      </section>

      <SearchBar onSearch={onSearch} submitLabel="Search hotels" />

      <section className="section">
        <div className="sectionHeader">
          <h2>Featured hotels</h2>
        </div>

        {loading ? (
          <div className="muted">Loading...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <div className="grid3">
            {featured.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}


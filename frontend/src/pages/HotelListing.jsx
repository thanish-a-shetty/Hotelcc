import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api'
import HotelCard from '../components/HotelCard'

export default function HotelListing() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const initialLocation = searchParams.get('location') || ''
  const [location, setLocation] = useState(initialLocation)
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '')
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '')
  const [sort, setSort] = useState(searchParams.get('sort') || 'rating_desc')

  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const queryParams = useMemo(() => {
    const params = {}
    if (location.trim()) params.location = location.trim()
    if (minPrice) params.minPrice = Number(minPrice)
    if (maxPrice) params.maxPrice = Number(maxPrice)
    if (minRating) params.minRating = Number(minRating)
    if (sort) params.sort = sort
    return params
  }, [location, minPrice, maxPrice, minRating, sort])

  useEffect(() => {
    let isMounted = true
    async function load() {
      try {
        setLoading(true)
        setError('')
        const res = await api.get('/hotels', { params: queryParams })
        if (isMounted) setHotels(res.data.hotels)
      } catch (_err) {
        if (isMounted) setError('Failed to load hotels.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    load()
    return () => {
      isMounted = false
    }
  }, [queryParams])

  function applyFilters() {
    const params = new URLSearchParams()
    if (location.trim()) params.set('location', location.trim())
    if (minPrice) params.set('minPrice', String(minPrice))
    if (maxPrice) params.set('maxPrice', String(maxPrice))
    if (minRating) params.set('minRating', String(minRating))
    if (sort) params.set('sort', sort)

    // Keep date/guest params if they exist; UI can reuse them later.
    const preserveKeys = ['checkIn', 'checkOut', 'guests']
    for (const key of preserveKeys) {
      const existing = searchParams.get(key)
      if (existing) params.set(key, existing)
    }

    setSearchParams(params, { replace: true })
  }

  function resetFilters() {
    setLocation('')
    setMinPrice('')
    setMaxPrice('')
    setMinRating('')
    setSort('rating_desc')
    setSearchParams({}, { replace: true })
  }

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1>Hotel Listing</h1>
          <p className="muted">Filter by location, price, rating and sort your results.</p>
        </div>
      </div>

      <section className="filtersCard">
        <h2 className="filtersTitle">Filters</h2>

        <div className="filtersGrid">
          <div className="field">
            <label className="label">Location</label>
            <input
              className="input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Miami"
            />
          </div>

          <div className="field">
            <label className="label">Min price</label>
            <input
              className="input"
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
            />
          </div>

          <div className="field">
            <label className="label">Max price</label>
            <input
              className="input"
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="500"
            />
          </div>

          <div className="field">
            <label className="label">Min rating</label>
            <input
              className="input"
              type="number"
              step={0.1}
              min={0}
              max={5}
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              placeholder="4.5"
            />
          </div>

          <div className="field">
            <label className="label">Sort</label>
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="price_asc">Price: low to high</option>
              <option value="rating_desc">Rating</option>
            </select>
          </div>
        </div>

        <div className="filtersActions">
          <button className="btn btnPrimary" type="button" onClick={applyFilters}>
            Apply
          </button>
          <button className="btn btnGhost" type="button" onClick={resetFilters}>
            Reset
          </button>
          <button
            className="btn btnGhost"
            type="button"
            onClick={() => navigate('/')}
            title="Go back to home"
          >
            Back to search
          </button>
        </div>
      </section>

      <section className="section">
        <div className="sectionHeader">
          <h2>Results</h2>
        </div>

        {loading ? (
          <div className="muted">Loading...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : hotels.length === 0 ? (
          <div className="muted">No hotels found for your filters.</div>
        ) : (
          <div className="grid3">
            {hotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}


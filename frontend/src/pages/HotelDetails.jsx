import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { api } from '../api'

export default function HotelDetails() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [searchParams] = useSearchParams()

  const [hotel, setHotel] = useState(null)
  const [images, setImages] = useState([])
  const [amenities, setAmenities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeImage, setActiveImage] = useState('')

  const preserve = useMemo(() => {
    const keys = ['checkIn', 'checkOut', 'guests']
    const out = {}
    for (const k of keys) {
      const v = searchParams.get(k)
      if (v) out[k] = v
    }
    return out
  }, [searchParams])

  useEffect(() => {
    let isMounted = true
    async function load() {
      try {
        setLoading(true)
        setError('')
        const res = await api.get(`/hotels/${id}`)
        if (!isMounted) return
        setHotel(res.data.hotel)
        setImages(res.data.images || [])
        setAmenities(res.data.amenities || [])
        setActiveImage(res.data.images?.[0] || res.data.hotel.image_url)
      } catch (_err) {
        if (isMounted) setError('Hotel not found.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    load()
    return () => {
      isMounted = false
    }
  }, [id])

  function onBookNow() {
    const params = new URLSearchParams()
    params.set('hotel_id', String(hotel?.id || id))
    for (const [k, v] of Object.entries(preserve)) params.set(k, v)
    navigate(`/book?${params.toString()}`)
  }

  if (loading) return <div className="container muted">Loading...</div>
  if (error) return <div className="container error">{error}</div>
  if (!hotel) return <div className="container">No hotel data.</div>

  return (
    <div className="container">
      <div className="detailsHeader">
        <button className="btn btnGhost" type="button" onClick={() => navigate(-1)}>
          Back
        </button>
        <div className="detailsTitleWrap">
          <h1>{hotel.name}</h1>
          <div className="muted">{hotel.location}</div>
          <div className="detailsRating">★ {Number(hotel.rating).toFixed(1)}</div>
        </div>

        <div className="pricePill">
          <div className="priceMain">${Number(hotel.price).toFixed(2)}</div>
          <div className="priceSub">per night</div>
        </div>
      </div>

      <section className="detailsGrid">
        <div className="galleryCard">
          <div className="galleryMain">
            <img src={activeImage || hotel.image_url} alt={hotel.name} />
          </div>
          <div className="galleryThumbs">
            {images.map((img, idx) => (
              <button
                type="button"
                key={idx}
                className={`thumbBtn ${img === activeImage ? 'thumbActive' : ''}`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt={`${hotel.name} image ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="infoCard">
          <h2 className="infoTitle">Amenities</h2>
          {amenities.length === 0 ? (
            <div className="muted">Amenities will be listed here.</div>
          ) : (
            <ul className="amenitiesList">
              {amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          )}

          <div className="infoDivider" />

          <div className="infoPriceRow">
            <div>
              <div className="muted">Total estimated price</div>
              <div className="strong">Calculate on booking</div>
            </div>

            <button className="btn btnPrimary btnWide" type="button" onClick={onBookNow}>
              Book Now
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}


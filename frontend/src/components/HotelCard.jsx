import { Link } from 'react-router-dom'

export default function HotelCard({ hotel }) {
  return (
    <div className="hotelCard">
      <div className="hotelImageWrap">
        <img className="hotelImage" src={hotel.image_url} alt={hotel.name} />
      </div>

      <div className="hotelBody">
        <div className="hotelTop">
          <h3 className="hotelName">{hotel.name}</h3>
          <div className="hotelRating" aria-label={`Rating ${hotel.rating}`}>
            ★ {Number(hotel.rating).toFixed(1)}
          </div>
        </div>

        <div className="hotelLocation">{hotel.location}</div>

        <div className="hotelPrice">
          <span className="hotelPriceAmount">${Number(hotel.price).toFixed(2)}</span>
          <span className="hotelPriceUnit">/ night</span>
        </div>

        <div className="hotelActions">
          <Link to={`/hotels/${hotel.id}`} className="btn btnPrimary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}


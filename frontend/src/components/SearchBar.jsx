import { useState } from 'react'

export default function SearchBar({ initial = {}, onSearch, submitLabel = 'Search' }) {
  const [location, setLocation] = useState(initial.location || '')
  const [checkIn, setCheckIn] = useState(initial.checkIn || '')
  const [checkOut, setCheckOut] = useState(initial.checkOut || '')
  const [guests, setGuests] = useState(initial.guests ? String(initial.guests) : '2')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch({
      location: location.trim(),
      checkIn,
      checkOut,
      guests: Number(guests) || 1,
    })
  }

  return (
    <form className="searchCard" onSubmit={handleSubmit}>
      <div className="field">
        <label className="label">Location</label>
        <input
          className="input"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Miami Beach"
        />
      </div>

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
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      <div className="searchActions">
        <button className="btn btnPrimary" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}


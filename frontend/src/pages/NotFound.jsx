import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container">
      <div className="error">Page not found.</div>
      <div style={{ marginTop: 16 }}>
        <Link to="/" className="btn btnPrimary">
          Back to home
        </Link>
      </div>
    </div>
  )
}


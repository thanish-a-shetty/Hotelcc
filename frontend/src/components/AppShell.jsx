import { Link, Outlet, useNavigate } from 'react-router-dom'
import { clearToken, getToken } from '../auth'

export default function AppShell() {
  const navigate = useNavigate()
  const token = getToken()

  function onLogout() {
    clearToken()
    navigate('/')
  }

  return (
    <div className="appShell">
      <header className="appHeader">
        <div className="brand">
          <Link to="/" className="brandLink">
            Hotelcc
          </Link>
        </div>

        <nav className="nav">
          <Link to="/hotels" className="navLink">
            Hotels
          </Link>
          <Link to="/my-bookings" className="navLink">
            My Bookings
          </Link>
        </nav>

        <div className="authControls">
          {token ? (
            <button className="btn btnSecondary" onClick={onLogout} type="button">
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn btnSecondary">
              Login
            </Link>
          )}
        </div>
      </header>

      <main className="appMain">
        <Outlet />
      </main>

      <footer className="appFooter">
        <span>Find your next stay with Hotelcc.</span>
      </footer>
    </div>
  )
}


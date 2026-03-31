import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import HotelListing from './pages/HotelListing'
import HotelDetails from './pages/HotelDetails'
import Booking from './pages/Booking'
import Auth from './pages/Auth'
import MyBookings from './pages/MyBookings'
import NotFound from './pages/NotFound'

import './styles/app.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<HotelListing />} />
          <Route path="/hotels/:id" element={<HotelDetails />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/book" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Route>

          <Route path="/login" element={<Auth />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

# Hotelcc - Full-Stack Hotel Booking (React + Express + PostgreSQL)

This is a stateless, JWT-authenticated hotel booking application.

## Features (Frontend)

- Home: hotel search (location, dates, guests) + featured hotels
- Hotel Listing: hotel cards with filters (price/rating/location) + sorting
- Hotel Details: gallery + amenities + “Book Now”
- Booking: date/guest selection + client-side total price estimate + confirm booking
- Login / Signup: email + password authentication (JWT)
- My Bookings: list bookings with status

## Features (Backend)

- REST APIs:
  - `GET /hotels`
  - `GET /hotels/:id`
  - `POST /signup`
  - `POST /login`
  - `POST /booking`
  - `GET /my-bookings`
- `GET /health` returns `OK`
- JWT auth (no server-side sessions)
- Optional DB initialization + dummy hotel seed when enabled
- Runs on `app.listen(3000, "0.0.0.0")` (configurable via `PORT` / `HOST`)

## Folder Structure

- `frontend/` - React (Vite) application
- `backend/` - Express API application
- `backend/db/` - SQL schema + dummy hotel seed

## Prerequisites

- Node.js
- PostgreSQL

## Backend Setup

1. Configure environment variables:
   - Copy `backend/.env.example` to `backend/.env`
   - Set a real `JWT_SECRET`
   - Ensure Postgres credentials match your local DB (or use `DATABASE_URL`)

2. (Dev convenience) Enable auto-init:
   - `DB_AUTO_INIT=true`
   - On startup, the app will create the required tables (if missing) and seed dummy hotels.

3. Start backend:
   - `cd backend`
   - `npm run dev`

Backend listens by default on `http://0.0.0.0:3000`.

## Frontend Setup

1. Configure environment variables:
   - Copy `frontend/.env.example` to `frontend/.env`
   - `VITE_API_URL` should point to your backend (default: `http://localhost:3000`)

2. Start frontend:
   - `cd frontend`
   - `npm run dev`

## API Notes

### Hotels

- `GET /hotels` supports optional query params:
  - `location` (partial match)
  - `minPrice`, `maxPrice`
  - `minRating`
  - `sort`: `price_asc` or `rating_desc`

- `GET /hotels/:id` returns:
  - `hotel` (from DB)
  - `images` + `amenities` (extra UI data from `backend/src/data/hotelMedia.js`)

### Auth

- `POST /signup` takes: `{ name, email, password }`
- `POST /login` takes: `{ email, password }` and returns `{ token }`
- Auth header format:
  - `Authorization: Bearer <jwt>`

### Booking

- `POST /booking` takes:
  - `{ hotel_id, check_in, check_out, guests }`
- Booking status is created as `confirmed`.
- The UI calculates and sends `total_price` as an estimate; backend stores only the required booking fields.

## DB Schema (Required Tables)

- `users (id, name, email, password)`
- `hotels (id, name, location, price, rating, image_url)`
- `bookings (id, user_id, hotel_id, check_in, check_out, status)`

## AWS Deployment Checklist (EC2 + ALB + Auto Scaling)

1. **Stateless app instances**
   - JWT-based auth (no sessions stored in memory)
   - Store the same `JWT_SECRET` on all instances (use SSM/Secrets Manager)

2. **ALB health checks**
   - Configure target group health check path: `/health`
   - Expected response body: `OK`

3. **Database**
   - Use RDS PostgreSQL (not local disk)
   - Provide DB credentials via environment variables

4. **Scaling**
   - Run multiple backend instances behind the ALB
   - Ensure CORS origin(s) are configured correctly

5. **Logging**
   - Send app logs to CloudWatch (configure stdout/stderr)


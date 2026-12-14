# Kochi Water Metro Ticket Booking System

A full-stack web application for booking Kochi Water Metro tickets, with an
admin dashboard to manage boats, routes, services, employees, leave and notifications.

BCA 6th semester major project (team of 5).

## Tech Stack
- Frontend: React, Vite
- Backend: Node.js, Express
- Database: MongoDB
- Payments: Razorpay
- Email: Gmail SMTP (app password)

## Features
- Ticket booking and booking history
- Boat, route and service management (admin)
- Employee and leave management
- Notifications
- Online payments

## Project Structure
- `backend/`  - REST API server
- `frontend/` - React web app

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- MongoDB running locally

### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your own values
4. (Optional) `node seed.js` to add starting data
5. `npm start`

The API runs on http://localhost:5001

### Frontend
1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`

Open http://localhost:5173

## Environment Variables
See `backend/.env.example` and `frontend/.env.example`.

## Screenshots
(Add screenshots here)

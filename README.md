# Avnya - Property Booking Platform

A full-stack property booking and accommodation rental platform built with modern web technologies.

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling & UI**: Ant Design, Lucide Icons
- **Mapping**: Leaflet & React-Leaflet
- **Animations**: GSAP
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens) & Cookie-Parser
- **File Uploads**: ImageKit
- **Email Service**: Nodemailer & Mailtrap
- **Security**: Helmet, CORS

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or pnpm
- MongoDB Atlas account or local MongoDB instance

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Arya4569/Avnya-Property-Booking-Platform.git
   cd Avnya-Property-Booking-Platform
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend/` directory based on `.env.example`:
   ```env
   PORT=8080
   ORIGIN_ACCESS_URL=http://localhost:5173
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=30d
   JWT_COOKIE_EXPIRES_IN=30
   MONGO_URI=your_mongodb_connection_string
   ```
   Start the backend server:
   ```bash
   npm start
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

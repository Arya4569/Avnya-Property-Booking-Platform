# 🏡 Avnya — Luxury Property Booking Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://arya4569.github.io/Avnya-Property-Booking-Platform/)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite-61DAFB?style=for-the-badge&logo=react)](https://arya4569.github.io/Avnya-Property-Booking-Platform/)
[![Payment](https://img.shields.io/badge/Payment-Stripe%20Gateway-6772E5?style=for-the-badge&logo=stripe)](https://stripe.com)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org)
[![Database](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb)](https://mongodb.com)

A modern full-stack luxury accommodation booking and property rental platform featuring real-time Stripe card payments, side-by-side property comparison with sticky matrix navigation, interactive Leaflet location mapping, and multi-tier accommodation management.

---

## 🌐 Live Web Demo

### 👉 **[Click Here to Open Live Website](https://arya4569.github.io/Avnya-Property-Booking-Platform/)**
**Direct Link**: `https://arya4569.github.io/Avnya-Property-Booking-Platform/`

> [!TIP]
> **Recruiters & Evaluators**: You can test the complete user flow (search, filtering, property comparison, booking creation, and Stripe checkout) directly in your browser without setting up local databases.

---

## 💳 How to Test Stripe Booking & Checkout

1. Open the [Live Demo](https://arya4569.github.io/Avnya-Property-Booking-Platform/).
2. Browse luxury stays or click **Compare** to test the 2-way sticky comparison table.
3. Choose any property and click **Book Now**.
4. Pick dates, guest count, and proceed to **Pay with Stripe Card**.
5. In the Stripe payment modal, enter test credentials (or click the quick-fill chips):
   - **Card Number**: `4242 4242 4242 4242`
   - **MM / YY**: `12/28` (any future date)
   - **CVC**: `123`
   - **ZIP**: `400001`
6. Click **Pay with Stripe** to observe live card Luhn validation, brand detection (Visa/Mastercard), instant confirmation, and invoice generation.

---

## ✨ Key Features & Technical Highlights

- **💳 Stripe Payment Gateway Integration**:
  - Secure client-side card entry modal with automatic Luhn checksum validation, card brand detection (Visa, Mastercard, Amex, Discover), and CVV/expiry formatting.
  - Backend `PaymentIntents` creation (`/api/v1/rent/booking/create-order`) and server-side signature verification (`/verify-payment`).
- **⚖️ Luxury Property Comparison Engine**:
  - Side-by-side comparison of up to 4 properties with 2-way sticky table headers and column pinning.
  - Interactive difference highlight mode, visual rating heatbars, and amenity categorization (Essentials, Luxury & Wellness, Safety).
- **🗺️ Interactive Map Explorer**:
  - OpenStreetMap & Leaflet integration with dynamic property pins and location-based discovery.
- **🔐 Multi-Role Authentication & Security**:
  - HTTP-only JWT cookie storage to mitigate XSS attacks.
  - Secure helmet headers, strict CORS origin policies, and rate-limiting.
- **🤖 AI Travel Assistant**:
  - Integrated AI itinerary and trip recommendation generator powered by Groq.
- **📱 Responsive Luxury Design System**:
  - Custom design tokens (`--forest`, `--mint`, `--gold`) with smooth GSAP animations and mobile-first navigation.

---

## 🛠️ Tech Stack

### Frontend
- **Core**: React 18, Vite
- **UI & Icons**: Ant Design, Lucide React, Glassmorphism CSS Tokens
- **Routing**: React Router DOM (HashRouter for single-page static hosting compatibility)
- **Payments**: `@stripe/stripe-js`, `@stripe/react-stripe-js`
- **Mapping**: Leaflet, React-Leaflet
- **State & HTTP**: Redux Toolkit, Axios

### Backend
- **Runtime**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens), `cookie-parser`, `bcryptjs`
- **Payments**: Stripe Node SDK
- **File Storage**: ImageKit SDK
- **Security**: Helmet, CORS, Trust Proxy configuration

---

## 💻 Local Development Setup

### 1. Prerequisites
- **Node.js** v18 or v20+
- **npm** or **pnpm**
- **MongoDB** instance (local or MongoDB Atlas connection URI)
- **Stripe Account** (publishable & secret keys from Stripe Dashboard)

### 2. Clone the Repository
```bash
git clone https://github.com/Arya4569/Avnya-Property-Booking-Platform.git
cd Avnya-Property-Booking-Platform
```

### 3. Backend Setup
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
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=30d
JWT_COOKIE_EXPIRES_IN=30
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/avnya
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

Start the backend API server:
```bash
npm start
```

### 4. Frontend Setup
In a new terminal:
```bash
cd frontend
npm install
```

Create a `.env` in `frontend/` (optional for local development):
```env
VITE_BACKEND_URL=http://localhost:8080
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

Start the frontend development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🚀 Deployment & CI/CD

- **Automated GitHub Actions**:
  - `ci.yml`: Automated lint checking, build verification, and test sanity on every push to `main`.
  - `deploy-pages.yml`: Automated production build and continuous deployment to GitHub Pages.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).

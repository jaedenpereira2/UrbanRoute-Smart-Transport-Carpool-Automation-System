# 🚗 UrbanRoutee — Smart Transport & Carpool Automation System

UrbanRoutee is a **smart commuting platform** designed to optimize daily travel for institutions and workplaces.  
It provides an integrated solution for **carpooling, automated bus scheduling, route optimization, eco‑tracking, and secure authentication**.

The platform reduces commute inefficiencies, lowers carbon footprint, and offers real‑time convenience using **intelligent algorithms, map routing, and role‑based systems**.

---

## ✨ Features
- **Smart Carpool Matching** — Route-based, time-based and proximity-based ride pairing.  
- **Automated Bus Scheduling** — Daily auto-refresh schedules using cron jobs.  
- **Role-Based System** — Driver & passenger flows.  
- **Live Route Maps** — Leaflet + OSRM routing.  
- **JWT Authentication** — Secure login/signup.  
- **User Profiles** — Saved locations, roles, and preferences.  
- **Eco Impact Score** — CO₂ savings calculation.  

---

## 🛠️ Tech Stack

### **Frontend**
- React + Vite  
- TailwindCSS  
- Leaflet & React‑Leaflet  
- Leaflet Routing Machine / OSRM  
- Axios  
- React Router DOM  

### **Backend**
- Node.js + Express  
- MongoDB + Mongoose  
- JWT Authentication  
- Dotenv  
- CORS  
- Node‑cron  
- Node‑fetch  

---

## ⚙️ Prerequisites
- **Node.js (v18+)**  
- **npm**  
- **MongoDB Atlas or Local MongoDB**  
- **Git**  
- A modern browser (Chrome recommended)

---

## 📁 Project Structure

```
UrbanRoutee/
│
├── backend/
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── BusRoute.js
│   │   ├── BusSchedule.js
│   │   ├── Carpool.js
│   │   ├── CarpoolRequest.js
│   │   ├── Request.js
│   │   └── User.js
│   ├── node_modules/
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── busRoutes.js
│   │   └── carpoolRoutes.js
│   ├── utils/
│   │   ├── busScheduler.js
│   │   ├── carpoolScheduler.js
│   │   └── matchRoutes.js
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── react.svg
│   │   ├── components/
│   │   │   ├── Map.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── BusSchedules.jsx
│   │   │   ├── Carpool.jsx
│   │   │   ├── CarpoolSchedules.jsx
│   │   │   ├── CreateBus.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DriverDashboard.jsx
│   │   │   ├── DriverPassengers.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Matches.jsx
│   │   │   ├── PassengerDashboard.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── VerifyOTP.jsx
│   │   ├── styles/
│   │   │   └── buttons.css
│   │   ├── utils/
│   │   │   └── geocode.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── .gitignore
└── README.md
```

---

## 🔧 Installation

### **1️⃣ Clone the Repository**

```bash
git clone <https://github.com/jaedenpereira2/UrbanRoute-Smart-Transport-Carpool-Automation-System.git>

cd Urbanroutee-main
```

---

### **2️⃣ Backend Setup**

```bash
cd backend
npm install
```

### Key Backend Dependencies  
`express`, `mongoose`, `jsonwebtoken`, `bcryptjs`, `dotenv`, `cors`, `node-cron`

### Create `.env`:

```
MONGO_URI=your_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

### **3️⃣ Frontend Setup**

```bash
cd ../frontend
npm install
```

If required, create `/frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:5000
```

---

## ▶️ Running the Application

### **Start Backend**

```bash
cd backend
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

### **Start Frontend**

```bash
cd frontend
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔐 Authentication & Roles

- Signup/login via frontend or API  
- Roles:
  - **driver** → can post rides & bus schedules  
  - **passenger** → can request carpools & view schedules  

Stored in:

```
localStorage.authToken
localStorage.role
```

---

## 🚘 Passenger Flow
- Request a carpool (pickup/drop/time)  
- View carpool matches  
- View bus schedules  
- Map preview (Leaflet)

---

## 🚍 Driver Flow
- Create carpool offers  
- Add/manage bus routes  
- Schedule buses  
- View matched passengers  

---

## 🔎 Carpool Matching Algorithm

### Route Matching Process:
1. Geocode addresses using Photon (OSM).  
2. Store coordinates as:

```
startCoords: { lat, lng }
endCoords: { lat, lng }
```

3. Apply:
- Haversine distance  
- Time similarity scoring  
- Route matching scoring  

**Matches appear only when 2+ rides overlap meaningfully.**

---

## 🚌 Bus Scheduling Logic
- BusRoute + BusSchedule models  
- Cron job auto‑updates schedules  
- Passengers view via `/schedules`  

---

## 🔧 Environment Variables (Backend)

```
MONGO_URI=
JWT_SECRET=
PORT=5000
EMAIL_API_KEY= (optional)
OSRM_BASE_URL= (optional)
```

---

## 🚨 Troubleshooting Guide

### **MongoDB Errors**
- Check correct `MONGO_URI`  
- Whitelist IP in Atlas  
- Ensure cluster is active  

### **Backend Not Starting**
- Change the port in `.env`  
- Check Node version  

### **Frontend Cannot Reach Backend**
- Backend must run on `5000`  
- Update `VITE_API_BASE_URL`  

### **Auth Issues**
- Clear localStorage  
- Ensure JWT_SECRET didn’t change  

### **Empty Carpool Matches**
- Ensure coords saved  
- Delete old DB entries without coords  
- Ensure 2+ user requests exist  

### **Leaflet Map Not Rendering**
- Import Leaflet CSS  
- OSRM demo server sometimes rate-limits  

---

## 📂 Code Reference

### backend/routes/
- authRoutes.js  
- carpoolRoutes.js  
- matchRoutes.js  
- busRoutes.js  
- adminRoutes.js  

### backend/models/
- User  
- Carpool  
- CarpoolRequest  
- BusRoute  
- BusSchedule  

### frontend/pages/
- Login  
- Signup  
- PassengerDashboard  
- DriverDashboard  
- Carpool  
- Matches  
- ScheduleView  

---

## 🌱 Future Improvements
- Replace OSRM demo with dedicated routing server  
- Add ML‑enhanced ride scoring  
- Real-time GPS integration  
- Push notifications  
- Filters & sorting for schedules  

---

EOF

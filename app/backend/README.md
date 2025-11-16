# GlamorGlow - Backend

This is the backend of **GlamorGlow**, a real-time appointment booking system for a professional makeup artist. It is built using **Node.js**, **Express**, and **MongoDB**, following the MVC pattern.

## 🧩 Features

- RESTful API endpoint for appointment booking
- MongoDB database integration using Mongoose
- Controller-based structure for better code separation
- .env configuration for security and flexibility

## 📁 Folder Structure

````

backend/
├── config/
│   └── db.js              # MongoDB connection logic
├── controllers/
│   └── appointmentController.js
├── models/
│   └── Appointment.js     # Mongoose schema
├── routes/
│   └── appointmentRoutes.js
├── .env                   # Environment variables
├── server.js              # Entry point
├── package.json

````

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
````

### 2. Set Up Environment

Create a `.env` file in the `backend/` root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Start the Server

```bash
npm run dev
```

> The server will run at `http://localhost:5000`

## 📦 Dependencies

* `express`
* `mongoose`
* `cors`
* `dotenv`
* `nodemon` (for dev)

## 📌 API Endpoint

### POST `/api/appointments`

Submit a new appointment.

--- 

**Response:**

```json
{
  "message": "Appointment saved successfully"
}
```

---

## ✅ Best Practices Followed

* MVC Pattern
* Environment variables via `.env`
* Modular route/controller separation
* Error handling with proper HTTP codes

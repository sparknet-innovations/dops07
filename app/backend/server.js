const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

// ✅ Allow both localhost and Azure frontend
const allowedOrigins = [
  'http://localhost:3000',
  'https://makeupartist-frontend.agreeabledune-76770a57.eastus.azurecontainerapps.io'
];

app.use(express.json());

// ✅ Simplify CORS middleware — Azure sometimes rejects dynamic origin checks
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log(`❌ Blocked by CORS: ${origin}`);
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// ✅ Ensure preflight OPTIONS handled globally
app.options('*', cors());

// ✅ Routes
app.use('/api/appointments', require('./routes/appointmentRoutes'));

// ✅ Default route
app.get('/', (req, res) => {
  res.send('Backend running fine 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

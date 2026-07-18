require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const chatRoutes = require('./routes/chat');
const appointmentRoutes = require('./routes/appointment');
const reportRoutes = require('./routes/report');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

// Basic rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use('/api', limiter);

// Routes
app.use('/api/chat', chatRoutes);
app.use('/api/book-appointment', appointmentRoutes);
app.use('/api/upload-report', reportRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

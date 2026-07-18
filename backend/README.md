# Backend Integration Guide: AI Medical Chatbot

This document explains how to extract the backend functionality of the AI Medical Chatbot feature and integrate it into another Node.js/Express project.

## 1. Required Dependencies

Install the following packages in your target project:

```bash
npm install @google/genai multer cors dotenv express-rate-limit
```

## 2. Core Directories to Copy

You need to copy the following directories/files from this project into your target backend project:

*   `routes/chat.js`
*   `routes/appointment.js`
*   `routes/report.js`
*   `controllers/reportController.js`
*   `services/geminiService.js` (Handles communication with Google's GenAI API)
*   `services/appointmentService.js` (Handles mock or real appointment scheduling logic)
*   `uploads/` (Create this directory if it doesn't exist, as it's used by multer for temporary file storage)

## 3. Server Setup (`server.js`)

In your target project's main Express setup file (e.g., `server.js` or `app.js`), you must import and use the routes.

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Required Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const chatRoutes = require('./routes/chat');
const appointmentRoutes = require('./routes/appointment');
const reportRoutes = require('./routes/report');

// Mount Routes
app.use('/api/chat', chatRoutes);
app.use('/api/book-appointment', appointmentRoutes);
app.use('/api/upload-report', reportRoutes); // Uses multer internally for multipart/form-data

// ... rest of your server setup
```

## 4. Environment Variables

Your target project must have a `.env` file with the following configurations:

```env
# Required for the chatbot to generate responses
GEMINI_API_KEY=your_google_genai_api_key

# Optional but recommended
PORT=5000
CORS_ORIGIN=*
```

## 5. How it Works (API Endpoints)

1.  **`POST /api/chat`**: Receives an array of `messages` and an optional `conversationState`. It uses `geminiService.js` to process the prompt and returns structured JSON (text response, interactive options, and flags like `showBookingButton`).
2.  **`POST /api/upload-report`**: Expects `multipart/form-data` with a file field (e.g., PDF/Image). The `reportController.js` uses `multer` to handle the upload and then parses the document using GenAI.
3.  **`POST /api/book-appointment`**: A lightweight endpoint to handle user requests to book an appointment based on chatbot interactions.

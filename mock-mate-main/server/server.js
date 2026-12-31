const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import configurations and middleware
const connectDB = require('./config/database');
const authRoutes = require('./routes/auth');
const interviewRoutes = require('./routes/interviews');
// const { notFound, errorHandler } = require('./middleware/errorHandler');

// Connect to database
connectDB();

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/interviews', interviewRoutes);


// Health check route
app.get('/api/health', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Server is running smoothly',
        environment: process.env.NODE_ENV
    });
});

// Error handling middleware
// app.use(notFound);
// app.use(errorHandler);

// Create uploads directory if it doesn't exist
const fs = require('fs');
const uploadsDir = path.join(__dirname, 'uploads/resumes');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
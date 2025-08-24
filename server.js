const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const notificationRoutes = require('./routes/notifications');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/notifications', notificationRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Insyd API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// In-memory storage (replaces MongoDB)
let notifications = [];

// Create a notification
router.post('/', (req, res) => {
  try {
    const { userId, type, sourceUserId, content } = req.body;
    
    const notification = {
      _id: uuidv4(),
      userId,
      type,
      sourceUserId,
      content,
      read: false,
      createdAt: new Date(),
      __v: 0
    };
    
    notifications.push(notification);
    res.status(201).json(notification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all notifications for a user
router.get('/:userId', (req, res) => {
  try {
    const userNotifications = notifications
      .filter(notification => notification.userId === req.params.userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json(userNotifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark notification as read
router.patch('/:id/read', (req, res) => {
  try {
    const notification = notifications.find(n => n._id === req.params.id);
    if (notification) {
      notification.read = true;
      res.json(notification);
    } else {
      res.status(404).json({ message: 'Notification not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all notifications (for debugging)
router.get('/', (req, res) => {
  res.json(notifications);
});

module.exports = router;
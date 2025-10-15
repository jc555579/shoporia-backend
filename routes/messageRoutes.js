const express = require('express');
const router = express.Router();
const { createMessage, getAllMessages, deleteMessage } = require('../controllers/messageController');

// Public route (for customers)
router.post('/', createMessage);

// Admin routes
router.get('/', getAllMessages);
router.delete('/:id', deleteMessage);

module.exports = router;

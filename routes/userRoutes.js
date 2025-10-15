const express = require('express');
const router = express.Router();
const { signupUser, loginUser, viewProfile, viewUsers } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes
router.post('/signup', signupUser);
router.post('/login', loginUser);

// Protected routes
router.get('/profile', protect, viewProfile);
router.get('/all', protect, adminOnly, viewUsers);

module.exports = router;

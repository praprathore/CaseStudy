const express = require('express');
const rateLimit = require('express-rate-limit');
const authMiddleware = require('../middleware/authMiddleware');
const { register, login, logout } = require('../controllers/authController');

const router = express.Router();

// Routes only map URL + method to a controller function. No logic here.
router.post('/register', register);
router.post('/login', login);
router.post('/logout',authMiddleware,logout);

module.exports = router;
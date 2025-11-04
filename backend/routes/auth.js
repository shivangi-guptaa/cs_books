const express = require('express');
const router = express.Router();
const { registerUser, loginUser, me } = require('../controllers/authController');
const verify = require('../middleware/verifyToken');

router.post('/register', registerUser);
router.post('/login', loginUser);


module.exports = router;

const express = require('express');
const router = express.Router();
const verify = require('../middleware/verifyToken');
const { createUserSubscription, mySubscription } = require('../controllers/subController');

router.post('/create', verify, createUserSubscription);
router.get('/me', verify, mySubscription);

module.exports = router;

const express = require("express");
const { getProfile } = require("../controllers/userController");
const verify = require("../middleware/verifyToken");

const router = express.Router();

// 👤 GET profile details
router.get("/me", verify, getProfile);

module.exports = router;

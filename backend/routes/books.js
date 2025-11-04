const express = require("express");
const multer = require("multer");
const { addBook, getAllBooks } = require("../controllers/bookController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/add", verifyToken, isAdmin, upload.single("file"), addBook);
router.get("/", getAllBooks);

module.exports = router;

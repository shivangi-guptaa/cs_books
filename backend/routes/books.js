const express = require("express");
const multer = require("multer");
const {
  addBook,
  getAllBooks,
  updateBook,
  deleteBook,
  getAllCategories,
} = require("../controllers/bookController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ✅ CRUD + filters
router.post("/add", verifyToken, isAdmin, upload.single("file"), addBook);
router.get("/", getAllBooks);
router.get("/categories", getAllCategories); // ✅ new route
router.put("/:id", verifyToken, isAdmin, upload.single("file"), updateBook);
router.delete("/:id", verifyToken, isAdmin, deleteBook);

module.exports = router;

const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");

const subs = require("./routes/subs");


// ✅ Import routes
const books = require("./routes/books");
const auth = require("./routes/auth");
const app = express();


app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // your React frontend
  credentials: true,
}));
app.use("/api/auth", auth);
app.use("/api/books", books);
app.use("/api/subs", subs);


// ✅ Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ✅ Serve uploaded files publicly
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Upload Route
app.post("/uploads", upload.single("pdf"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  res.json({
    message: "File uploaded successfully",
    filename: req.file.filename,
    fileUrl: `http://localhost:5000/uploads/${req.file.filename}`,
  });
});

// ✅ Mount books routes
app.use("/api/books", books);

// ✅ Serve uploaded PDFs without 403 errors
app.get("/pdf/:filename", (req, res) => {
  const filePath = path.join(__dirname, "uploads", req.params.filename);
  res.sendFile(filePath);
});

// ✅ Start server
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});

// Import MySQL connection
const pool = require("../db");

// 📚 ADD NEW BOOK (Admin only)
exports.addBook = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a book file" });
    }

    const filePath = `/uploads/${req.file.filename}`;

    const sql = `
      INSERT INTO books (title, author, category, description, file_url)
      VALUES (?, ?, ?, ?, ?)
    `;

    await pool.query(sql, [
      req.body.title,
      req.body.author,
      req.body.category,
      req.body.description,
      filePath,
    ]);

    res.status(201).json({ message: "Book uploaded successfully!" });
  } catch (err) {
    console.error("❌ Error adding book:", err);
    res.status(500).json({ message: "Server error while adding book" });
  }
};

// 📖 GET ALL BOOKS (supports title, author, category filters)
exports.getAllBooks = async (req, res) => {
  try {
    const { title, author, category } = req.query;
    let sql = "SELECT * FROM books WHERE 1=1";
    const params = [];

    if (title) {
      sql += " AND title LIKE ?";
      params.push(`%${title}%`);
    }
    if (author) {
      sql += " AND author LIKE ?";
      params.push(`%${author}%`);
    }
    if (category) {
      sql += " AND category LIKE ?";
      params.push(`%${category}%`);
    }

    sql += " ORDER BY book_id DESC";
    const [books] = await pool.query(sql, params);
    res.json(books);
  } catch (err) {
    console.error("❌ Error fetching books:", err);
    res.status(500).json({ message: "Server error while fetching books" });
  }
};

// ✏️ UPDATE BOOK (Admin)
exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, category, description } = req.body;

    let filePath = req.body.file_url;
    if (req.file) {
      filePath = `/uploads/${req.file.filename}`;
    }

    const sql = `
      UPDATE books
      SET title = ?, author = ?, category = ?, description = ?, file_url = ?
      WHERE book_id = ?
    `;
    await pool.query(sql, [title, author, category, description, filePath, id]);

    res.json({ message: "Book updated successfully!" });
  } catch (err) {
    console.error("❌ Error updating book:", err);
    res.status(500).json({ message: "Server error while updating book" });
  }
};

// 🗑️ DELETE BOOK (Admin)
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM books WHERE book_id = ?", [id]);
    res.json({ message: "Book deleted successfully!" });
  } catch (err) {
    console.error("❌ Error deleting book:", err);
    res.status(500).json({ message: "Server error while deleting book" });
  }
};

// 📂 GET ALL UNIQUE CATEGORIES (for filters)
exports.getAllCategories = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT DISTINCT category FROM books WHERE category IS NOT NULL");
    const categories = rows.map((r) => r.category);
    res.json(categories);
  } catch (err) {
    console.error("❌ Error fetching categories:", err);
    res.status(500).json({ message: "Server error while fetching categories" });
  }
};

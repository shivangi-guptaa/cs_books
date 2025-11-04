import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    file: null,
  });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // 🟢 Fetch books with filters
  const fetchBooks = async (filters = {}) => {
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await axios.get(`http://localhost:5000/api/books?${query}`);
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, file: e.target.files[0] });
  };

  // 🟢 CREATE / UPDATE BOOK
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/books/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Book updated successfully!");
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/api/books/add", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Book uploaded successfully!");
      }

      setForm({ title: "", author: "", category: "", description: "", file: null });
      fetchBooks();
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Error while saving book");
    }
  };

  // 🗑️ DELETE BOOK
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBooks();
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  // ✏️ POPULATE FORM FOR EDIT
  const handleEdit = (book) => {
    setEditId(book.book_id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
      file: null,
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">📚 Admin Dashboard</h1>

      {/* 🧾 Book Upload Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 mb-6 border p-4 rounded bg-gray-100"
      >
        <input
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleChange}
          className="p-2 w-full"
        />
        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className="p-2 w-full"
        />
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="p-2 w-full"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 w-full"
        />
        <input type="file" onChange={handleFileChange} />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {editId ? "Update Book" : "Upload Book"}
        </button>
      </form>

      {/* 🔍 Search Filters */}
      <h2 className="text-xl font-semibold mb-2">All Books</h2>
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by title"
          className="p-2 border rounded w-1/3"
          onChange={(e) => fetchBooks({ title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Search by author"
          className="p-2 border rounded w-1/3"
          onChange={(e) => fetchBooks({ author: e.target.value })}
        />
        <input
          type="text"
          placeholder="Search by category"
          className="p-2 border rounded w-1/3"
          onChange={(e) => fetchBooks({ category: e.target.value })}
        />
      </div>

      {/* 📚 Book List */}
      <div className="grid grid-cols-3 gap-4">
        {books.map((book) => (
          <div key={book.book_id} className="border p-3 rounded shadow bg-white">
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p>{book.author}</p>
            <p className="text-sm text-gray-600">{book.category}</p>
            <a href={`http://localhost:5000${book.file_url}`} target="_blank" rel="noreferrer">
              View / Download
            </a>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(book)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(book.book_id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;

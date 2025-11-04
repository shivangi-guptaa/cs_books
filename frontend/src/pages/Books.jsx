import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ title: "", author: "", category: "" });

  // 🔹 Fetch Books with Filters
  const fetchBooks = async (filters = {}) => {
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await axios.get(`http://localhost:5000/api/books?${query}`);
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  // 🔹 Fetch Categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  // 🔹 Handle Filter Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    fetchBooks(newFilters);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">📖 Explore Books</h1>

      {/* 🔍 Filters Section */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          name="title"
          placeholder="Search by title"
          value={filters.title}
          onChange={handleChange}
          className="border p-2 rounded w-full sm:w-1/3"
        />
        <input
          type="text"
          name="author"
          placeholder="Search by author"
          value={filters.author}
          onChange={handleChange}
          className="border p-2 rounded w-full sm:w-1/3"
        />
        <select
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="border p-2 rounded w-full sm:w-1/3"
        >
          <option value="">All Categories</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* 📚 Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.length === 0 ? (
          <p className="text-gray-500">No books found...</p>
        ) : (
          books.map((book) => (
            <div key={book.book_id} className="border p-4 rounded shadow bg-white">
              <h3 className="text-lg font-semibold">{book.title}</h3>
              <p className="text-sm text-gray-700">{book.author}</p>
              <p className="text-xs text-gray-500 mb-2">{book.category}</p>
              <p className="text-sm mb-3">{book.description?.slice(0, 80)}...</p>
              <Link
                to={`http://localhost:5000${book.file_url}`}
                target="_blank"
                className="text-blue-600 underline"
              >
                View / Download
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

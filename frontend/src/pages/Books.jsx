import React, { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);

  // ✅ Fetch books from backend
  useEffect(() => {
    API.get("/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  // ✅ Function to open PDF properly in new tab
  const openPDF = (fileUrl) => {
    if (!fileUrl) {
      alert("No file available for this book!");
      return;
    }

    // Ensure the URL has correct backend path
    const fullUrl = fileUrl.startsWith("http")
      ? fileUrl
      : `http://localhost:5000${fileUrl}`;

    window.open(fullUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold text-blue-700">Available Books</h3>
        <Link
          to="/subscribe"
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          Get Subscription
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.length === 0 ? (
          <p className="text-gray-500 italic">No books available yet.</p>
        ) : (
          books.map((b) => (
            <div
              key={b.book_id}
              className="border rounded-xl shadow hover:shadow-lg p-4 bg-white transition"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-20 bg-blue-100 rounded-md flex items-center justify-center text-blue-700 font-bold text-xl">
                  {(b.title || "B").charAt(0)}
                </div>

                <div className="flex-1">
                  <h4 className="font-semibold text-lg text-gray-800">
                    {b.title}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {b.description?.slice(0, 100) || "No description available."}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <Link
                      to={`/books/${b.book_id}`}
                      className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-100"
                    >
                      View Details
                    </Link>

                    <button
                      onClick={() => openPDF(b.file_url)}
                      className="text-sm border border-blue-700 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-700 hover:text-white transition"
                    >
                      Open PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

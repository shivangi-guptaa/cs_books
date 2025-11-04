import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
       const token = localStorage.getItem("token");
const res = await API.get("/auth/user/me", {
  headers: { Authorization: `Bearer ${token}` },
});

        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <p className="text-center mt-8">Loading profile...</p>;
  if (error) return <p className="text-center text-red-500 mt-8">{error}</p>;
  if (!profile) return <p className="text-center text-gray-600 mt-8">No profile data found.</p>;

  const { user, subscription, readingProgress } = profile;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 mt-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">👤 My Profile</h1>

      {/* User Info */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">User Information</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p>
  <strong>Role:</strong>{" "}
  {user.role_id === 1 || user.role === "admin"
    ? "Admin"
    : "Subscriber"}
</p>

      </div>

      {/* Subscription Info */}
      <div className="mb-6 border-t pt-4">
        <h2 className="text-xl font-semibold mb-2">Subscription Details</h2>
        {subscription ? (
          <>
            <p><strong>Plan:</strong> {subscription.plan_name}</p>
            <p><strong>Start Date:</strong> {new Date(subscription.start_date).toLocaleDateString()}</p>
            <p><strong>End Date:</strong> {new Date(subscription.end_date).toLocaleDateString()}</p>
            <p><strong>Status:</strong> {subscription.is_active ? "✅ Active" : "❌ Expired"}</p>
          </>
        ) : (
          <p className="text-gray-500">No active subscription found.</p>
        )}
      </div>

      {/* Reading Progress */}
      <div className="border-t pt-4">
        <h2 className="text-xl font-semibold mb-2">📚 Reading Progress</h2>
        <p><strong>Total Books Read:</strong> {readingProgress.totalBooksRead}</p>
        <p>
          <strong>Last Read:</strong>{" "}
          {readingProgress.lastRead
            ? new Date(readingProgress.lastRead).toLocaleString()
            : "No reading activity yet"}
        </p>
      </div>
    </div>
  );
}

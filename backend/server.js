const pool = require("../db");

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch user info
    const [userRows] = await pool.query(
      "SELECT id, name, email, role_id FROM users WHERE id = ?",
      [userId]
    );
    if (userRows.length === 0)
      return res.status(404).json({ message: "User not found" });

    const user = userRows[0];

    // Fetch subscription info
    const [subs] = await pool.query(
      `SELECT us.*, s.name AS plan_name, s.price, s.duration_days
       FROM user_subscriptions us
       JOIN subscriptions s ON us.subscription_id = s.subscription_id
       WHERE us.user_id = ?
       ORDER BY us.end_date DESC
       LIMIT 1`,
      [userId]
    );

    const subscription = subs.length ? subs[0] : null;

    // Example reading progress data (temporary)
    const readingProgress = {
      totalBooksRead: 3,
      lastRead: "2025-11-03T10:00:00Z",
    };

    res.json({ user, subscription, readingProgress });
  } catch (err) {
    console.error("❌ Error fetching profile:", err);
    res.status(500).json({ message: "Server error while fetching profile" });
  }
};

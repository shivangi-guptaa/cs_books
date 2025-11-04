const pool = require("../db");

// 👤 Get user profile details + subscription + reading progress
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;

    // 1️⃣ Fetch user info
    const [userRows] = await pool.query(
      "SELECT user_id, name, email, role_id, role FROM users WHERE user_id = ?",
      [userId]
    );
    const user = userRows[0];

    if (!user) return res.status(404).json({ message: "User not found" });

    // 2️⃣ Fetch subscription info
    const [subs] = await pool.query(
      `SELECT s.name AS plan_name, us.start_date, us.end_date, us.is_active
       FROM user_subscriptions us
       JOIN subscriptions s ON us.subscription_id = s.subscription_id
       WHERE us.user_id = ? ORDER BY us.id DESC LIMIT 1`,
      [userId]
    );

    const subscription = subs.length ? subs[0] : null;

    // 3️⃣ Fetch reading progress (downloaded / accessed books)
    const [readingStats] = await pool.query(
      `SELECT COUNT(*) AS total_books, MAX(access_time) AS last_read
       FROM book_access_logs WHERE user_id = ?`,
      [userId]
    );

    res.json({
      user,
      subscription,
      readingProgress: {
        totalBooksRead: readingStats[0].total_books || 0,
        lastRead: readingStats[0].last_read || null,
      },
    });
  } catch (err) {
    console.error("❌ Error fetching profile:", err);
    res.status(500).json({ message: "Server error while fetching profile" });
  }
};

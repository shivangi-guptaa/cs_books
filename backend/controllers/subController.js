const pool = require('../db');

exports.createUserSubscription = async (req,res) => {
  try {
    const userId = req.userId;
    const { subscription_id } = req.body;
    const [plans] = await pool.query('SELECT * FROM subscriptions WHERE subscription_id = ?', [subscription_id]);
    if(!plans.length) return res.status(400).json({message:'Invalid plan'});
    const plan = plans[0];
    const start = new Date();
    const end = new Date();
    end.setDate(end.getDate() + plan.duration_days);
    await pool.query('INSERT INTO user_subscriptions (user_id, subscription_id, start_date, end_date, is_active) VALUES (?,?,?,?,TRUE)', [userId, subscription_id, start, end]);
    // add payment record (mock)
    await pool.query('INSERT INTO payments (user_id, amount, payment_method, status) VALUES (?,?,?,?)', [userId, plan.price, 'mock', 'SUCCESS']);
    res.json({message:'Subscription created', start_date: start, end_date: end});
  } catch (err) { console.error(err); res.status(500).json({message:'Server error'}); }
};

exports.mySubscription = async (req,res) => {
  try {
    const userId = req.userId;
    const [rows] = await pool.query('SELECT * FROM user_subscriptions WHERE user_id = ? ORDER BY end_date DESC LIMIT 1', [userId]);
    if(!rows.length) return res.json({active:false});
    const s = rows[0];
    const active = new Date(s.end_date) > new Date();
    res.json({active, subscription: s});
  } catch (err) { console.error(err); res.status(500).json({}); }
};

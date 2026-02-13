const db = require("../database/database");
const leaderBoard = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT 
        u.id AS user_id,
        u.name,
        SUM(e.amount) AS total_amount
      FROM 
        expencdata AS e
      JOIN 
        userdata AS u
      ON 
        e.userdata_id = u.id
      GROUP BY 
        u.id, u.name
      ORDER BY 
        total_amount DESC
    `);
    setTimeout(() => {
      res.json(rows);
    }, 2000);
  } catch (error) {
    console.error("❌ Error fetching leaderBoard:", error);
    res.status(500).json({ error: error });
  }
};

module.exports = { leaderBoard };

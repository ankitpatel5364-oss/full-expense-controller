const jwt = require("jsonwebtoken");
const jwtsecret = "jwtsecret";
const db = require("../database/database");
const bcrypt = require("bcrypt");

const getinfoUserData = async (req, res) => {
  const token = req.headers.token;
  let decoded = jwt.verify(token, jwtsecret);
  const userId = decoded.id;
  
  try {
    const [rows] = await db
      .promise()
      .query(
        `select id,email,buy_premium,type,Active from userdata WHERE id = ?`,
        [userId]
      );

    setTimeout(() => {
      res.json(rows);
    }, 2000);
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({ error: error });
  }
};

module.exports = { getinfoUserData };

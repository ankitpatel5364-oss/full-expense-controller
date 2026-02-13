const db = require("../database/database");
const jwt = require("jsonwebtoken");
const jwt_key = process.env.JWT_SECRET_KEY;

async function authMiddleware(req, res, next) {
  const token = req.headers.token;
  const result = jwt.verify(token, jwt_key);

  if (result?.id) {
    try {
      let id = result.id;
      const [rows] = await db
        .promise()
        .query(`select * from userdata where id = "${id}"`);
 
      const data = {
        buy_premium: rows[0].buy_premium,
        type: rows[0].type,
        Active: rows[0].Active,
        id: rows[0].id,
      };
      if (data.Active) {
        req.userData = data;
        next();
      } else {
        res.json("your not premium member");
      }
    } catch (error) {
      console.error("❌ Error creating todo:", error);
      res.status(500).json({ error: error });
    }
    // next();
  }
  // send 401 and error
}

module.exports = authMiddleware;

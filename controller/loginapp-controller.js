
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../database/database");

const loginAppData = async (req, res) => {
  
  try {
    const email = req.body.email;
    const password = req.body.password;
    const [rows] = await db
    .promise()
    .query(`select * from userdata where email = "${email}"`);
    // bcrypt comoare password
    
    const isMatch = await bcrypt.compare(password, rows[0].password);
    
    const data = {
      email: rows[0].email,
      buy_premium: rows[0].buy_premium,
      type: rows[0].type,
      Active: rows[0].Active,
      id: rows[0].id,
    };
    
    if (!rows[0]) {
      return res.json({
        success: "false",
        message: "acount not exist",
      });
    } else if (isMatch) {
      if (rows[0].Active == 0) {
        return res.json({
          success: "false",
          message: "your acount is dormet",
        });
      } else {
        var token = jwt.sign({ id: rows[0].id }, "jwtsecret");
        return res.json({
          rows: data,
          token,
          success: "true",
          message: "login your acount",
        });
      }
    } else {
      return res.json({
        success: "false",
        message: "increct password",
      });
    }
  } catch (error) {
    console.error("❌ Error creating todo:", error);
    res.status(500).json({ error: error });
  }
}



module.exports = { loginAppData };
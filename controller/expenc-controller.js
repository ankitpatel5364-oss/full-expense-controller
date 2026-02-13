const db = require("../database/database");
const jwt = require("jsonwebtoken");
const jwtsecret = "jwtsecret";

const poseExpencData = async (req, res) => {
  try {
    const discription = req.body.discription;
    const date = req.body.date;
    const title = req.body.title;
    const amount = req.body.amount;
    const type = req.body.type;
    const userdata_id = req.body.userdata_id;

    const [result] = await db.promise().query(`
      insert into expencdata
      (discription,date,title,amount,type,userdata_id)
      value
      ( "${discription}","${date}","${title}","${amount}","${type}","${userdata_id}")
      `);
    res.json(result);
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({ error: error });
  }
};

const putExpencData = async (req, res) => {
  try {
    const discription = req.body.discription;
    const amount = req.body.amount;
    const title = req.body.title;
    const type = req.body.type;
    const date = req.body.date;
    const id = req.body.id;
    const [result] = await db.promise().query(`
      update expencdata
    set discription = "${discription}",
    amount = "${amount}",
    title = "${title}",
    type = "${type}",
   date = "${date}"
   where id = "${id}"
      `);

    res.json(result);
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({ error: error });
  }
};

const getExpencData = async (req, res) => {
  const userId = req.userData.id;

  try {
    const [rows] = await db
      .promise()
      .query(`select * from expencdata  WHERE userdata_id = ?`, [userId]);

    res.json(rows);
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({ error: error });
  }
};

const deleteExpencData = async (req, res) => {
  try {
    let id = req.body.id;

    const [result] = await db.promise().query(`
  delete from expencdata
  where id= "${id}"`);

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

module.exports = {
  poseExpencData,
  putExpencData,
  getExpencData,
  deleteExpencData,
};

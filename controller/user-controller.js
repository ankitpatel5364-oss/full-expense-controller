const db = require("../database/database");
const bcrypt = require("bcrypt");

const getUserData = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`select * from userdata`);
    setTimeout(() => {
      res.json(rows);
    }, 2000);
  } catch (error) {
    console.error("❌ Error fetching userdata:", error);
    res.status(500).json({ error: error });
  }
};

const postUserData = async (req, res) => {
  try {
    const name = req.body.name;
    const mobail_no = req.body.mobail_no;
    const email = req.body.email;
    const password = req.body.password;
    const type = req.body.type;
    // canvart normal password to bcrypt password
    const hashedPassword = await bcrypt.hash(`${password}`, 10);

    const [result] = await db.promise().query(`
          insert into userdata
          (name,mobail_no,email,password,type)
            value
            ('${name}', '${mobail_no}','${email}','${hashedPassword}','${type}')`);
    res.json(result);
  } catch (error) {
    console.error("❌ Error creating todo:", error);
    res.status(500).json({ error: error });
  }
};

const putUserData = async (req, res) => {
  try {
    name = req.body.name;
    mobail_no = req.body.mobail_no;
    email = req.body.email;
    password = req.body.password;
    id = req.body.id;
    type = req.body.type;
    Active = req.body.Active;

    const [result] = await db.promise().query(`
update userdata
 set name = "${name}",
mobail_no= "${mobail_no}",
email = "${email}",
password = "${password}",
type = "${type}",
Active = ${Active}
where id = "${id}";
`);
    res.json(result);
  } catch (error) {
    console.log("error123", error);
    res.status(500).json({ error: error });
  }
};

const deleteUserData = async (req, res) => {
  try {
    id = req.body.id;
    const [result] = await db.promise().query(`
  delete from userdata
  where id = "${id}"`);

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error });
  }
}
module.exports = {
  getUserData,
  postUserData,
  putUserData,
  deleteUserData,
};

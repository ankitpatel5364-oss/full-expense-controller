
const db = require("../database/database")

const buyPremiumData = async (req, res) => {
  try {
    id = req.body.id;
    buy_premium = req.body.buy_premium;

    const [result] = await db.promise().query(`
update userdata
set buy_premium = ${buy_premium}
 where id = "${id}";
`);
    res.json(result);
  } catch (error) {
    console.log("error123", error);
    res.status(500).json({ error: error });
  }
}



module.exports = { buyPremiumData };
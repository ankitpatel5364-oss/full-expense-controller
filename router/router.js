const express = require("express");
const router = express.Router();
const userController = require("../controller/user-controller");
const expenController = require("../controller/expenc-controller");
const getinfoUserData = require("../controller/getinfo-conrtroller");
const buyPremiumData = require("../controller/buypremium-controller");
const loginAppData = require("../controller/loginapp-controller");
const leaderBoard = require("../controller/leaderBoard");
const authMiddleware = require("../middleware/auth-middleware");

// user Routs
router.get("/userdata",authMiddleware,userController.getUserData);
router.post("/userdata", userController.postUserData);
router.put("/userdata",authMiddleware, userController.putUserData);
router.delete("/userdata",authMiddleware,userController.deleteUserData);

// expencdata routs
// params
router.get("/expencdata/:id", authMiddleware, expenController.getExpencData);
router.post("/expencdata",authMiddleware, expenController.poseExpencData);
router.put("/expencdata",authMiddleware, expenController.putExpencData);
router.delete("/expencdata", authMiddleware, expenController.deleteExpencData);

router.get("/leaderBoard", leaderBoard.leaderBoard);

router.put("/buyPremium",authMiddleware, buyPremiumData.buyPremiumData);

router.post("/loginApp",loginAppData.loginAppData);

router.get("/getinfo",authMiddleware,getinfoUserData.getinfoUserData);

router.use((req, res) => {
  res.status(404).json({ error: "Not Found!----"});
});
module.exports = router;

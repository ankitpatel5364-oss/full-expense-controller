const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const router = require("./router/router");
const PORT = 2000;

// middleware to parse json bodies

app.use(cors());
app.use(express.json());
app.use("/", router);

// start server

app.listen(PORT, () => {
  console.log(`server listeening on http:// localhost:${PORT}`);
});

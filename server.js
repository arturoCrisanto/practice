const express = require("express");
const app = express();
require("dotenv").config();
const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/merin", (req, res) => {
  res.send("piyos");
});
app.get("/merin/piyos", (req, res) => {
  res.send("Hello, piyos!");
});

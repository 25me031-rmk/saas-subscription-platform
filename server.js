const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// Home Route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});


// Database Test Route
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).send("Database Error");
  }
});


// Register Route
app.post("/register", async (req, res) => {
  try {

    const { name, email, password } = req.body;

    await pool.query(
      "INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4)",
      [name, email, password, "user"]
    );

    res.json({
      message: "User Registered Successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Registration Error");
  }
});


// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
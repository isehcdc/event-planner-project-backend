const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "event_planner"
});

db.connect((err) => {
    if (err) {
        console.error("MySQL Connection Error:", err);
        return;
    }
    console.log("MySQL Connected!");
});

app.get("/", (req, res) => {
    res.send("Event Planner API working");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

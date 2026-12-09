require("dotenv").config();

const { Pool } = require("pg");

console.log("Database:", process.env.DB_NAME);
console.log("Username:", process.env.DB_USER);
console.log("Password loaded:", typeof process.env.DB_PASSWORD === "string");

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

module.exports = pool;

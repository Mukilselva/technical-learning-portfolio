
const pool = require("./database");

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("PostgreSQL connected successfully!");
        console.log(result.rows);

    } catch (error) {
        console.error("Connection failed:", error.message);

    } finally {
        await pool.end();
    }
}

testConnection();


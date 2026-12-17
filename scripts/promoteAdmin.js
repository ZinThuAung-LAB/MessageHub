require("dotenv").config();

const { Pool } = require("pg");

const connectionString = process.env.MESSAGEHUB_EXTERNAL_DATABASE_URL;

const username = process.argv[2]?.trim().toLowerCase();

if (!connectionString || !username) {
  throw new Error("Database URL and username are required.");
}

const pool = new Pool({ connectionString });

async function promoteAdmin() {
  try {
    const database = await pool.query("SELECT current_database() AS database");

    if (database.rows[0].database !== "messagehub") {
      throw new Error("Connected to the wrong database.");
    }

    const result = await pool.query(
      `UPDATE users
       SET is_admin = TRUE
       WHERE username = $1
       RETURNING id, username, is_admin`,
      [username],
    );

    if (result.rows.length === 0) {
      console.log("User not found. No changes made.");
      return;
    }

    console.log("Administrator promotion successful:");
    console.log(result.rows[0]);
  } catch (error) {
    console.error("Promotion failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

promoteAdmin();

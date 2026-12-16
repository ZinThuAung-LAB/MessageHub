const pool = require("./pool");

async function testConnection() {
  try {
    const result = await pool.query(`
      SELECT
        current_database() AS database,
        current_schema() AS schema,
        current_setting('search_path') AS search_path
    `);

    console.log("Node.js database connection:");
    console.log(result.rows[0]);

    const columns = await pool.query(`
      SELECT column_name
      FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = 'users'
      ORDER BY ordinal_position
    `);

    console.log("Users table columns:");
    console.log(columns.rows.map((row) => row.column_name));

    const userTest = await pool.query(`
  SELECT
    id,
    first_name,
    last_name,
    username,
    is_member,
    is_admin,
    created_at
  FROM users
  LIMIT 1
`);

    console.log("Direct users query:", userTest.rows);
  } catch (error) {
    console.error(error);
  } finally {
    await pool.end();
  }
}

testConnection();

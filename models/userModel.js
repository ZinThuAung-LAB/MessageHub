const pool = require("../db/pool");

async function createUser({ firstName, lastName, username, passwordHash }) {
  const query = `
      INSERT INTO users (
        first_name, last_name, username, password_hash
      )
      VALUES ($1, $2, $3, $4)
      RETURNING id, first_name, last_name, username, is_member, is_admin, created_at
    `;

  const { rows } = await pool.query(query, [
    firstName,
    lastName,
    username,
    passwordHash,
  ]);

  return rows[0];
}

async function findUserByUsername(username) {
  const query = `
    SELECT 
      id,
      first_name,
      last_name,
      username,
      password_hash,
      is_member,
      is_admin,
      created_at
    FROM users 
    WHERE username = $1
    `;

  const { rows } = await pool.query(query, [username]);

  return rows[0] || null;
}

async function findUserById(id) {
  const query = `
  SELECT
    id,
    first_name,
    last_name,
    username,
    is_member,
    is_admin,
    created_at
  FROM users
  WHERE id = $1
  `;

  const { rows } = await pool.query(query, [id]);

  return rows[0] || null;
}

async function updateMembershipStatus(userId) {
  const query = `
      UPDATE users
      SET is_member = TRUE
      WHERE id = $1
      RETURNING id, is_member
    `;

  const { rows } = await pool.query(query, [userId]);

  return rows[0] || null;
}

module.exports = {
  createUser,
  findUserByUsername,
  findUserById,
  updateMembershipStatus,
};

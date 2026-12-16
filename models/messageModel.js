const pool = require("../db/pool");

async function createMessage({ title, text, userId }) {
  const query = `
      INSERT INTO messages (
        title,
        text,
        user_id
      )
      VALUES ($1, $2, $3)
      RETURNING id, title, text, created_at, user_id
    `;

  const { rows } = await pool.query(query, [title, text, userId]);

  return rows[0];
}

async function getAllMessages(showAuthorDetails = false) {
  if (showAuthorDetails) {
    const query = `
          SELECT 
            messages.id,
            messages.title,
            messages.text,
            messages.created_at,
            users.first_name,
            users.last_name,
            users.username
          FROM messages
          JOIN users ON messages.user_id = users.id
          ORDER BY messages.created_at DESC
        `;

    const { rows } = await pool.query(query);

    return rows;
  }

  const query = `
      SELECT 
        id,
        title,
        text
      FROM messages
      ORDER BY created_at DESC
    `;

  const { rows } = await pool.query(query);

  return rows;
}

async function deleteMessage(messageId) {
  const query = `
    DELETE FROM messages
    WHERE id = $1
    RETURNING id
  `;

  const { rows } = await pool.query(query, [messageId]);

  return rows[0] || null;
}

module.exports = {
  createMessage,
  getAllMessages,
  deleteMessage,
};

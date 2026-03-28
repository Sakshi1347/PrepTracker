const pool = require("../db");

const createQuestion = async ({ title, topicId, platformId, difficulty, link }) => {
  const [result] = await pool.execute(
    `INSERT INTO questions (title, topic_id, platform_id, difficulty, link)
     VALUES (?, ?, ?, ?, ?)`,
    [title, topicId, platformId, difficulty, link || null]
  );
  return result.insertId;
};

const getQuestions = async ({
  platformId,
  subjectId,
  topicId,
  subject,
  topic,
  difficulty,
  search
}) => {
  const conditions = [];
  const values = [];

  if (platformId) {
    conditions.push("q.platform_id = ?");
    values.push(platformId);
  }

  if (subjectId) {
    conditions.push("s.id = ?");
    values.push(subjectId);
  }

  if (subject) {
    conditions.push("s.name = ?");
    values.push(subject);
  }

  if (topicId) {
    conditions.push("t.id = ?");
    values.push(topicId);
  }

  if (topic) {
    conditions.push("t.name = ?");
    values.push(topic);
  }

  if (difficulty) {
    conditions.push("q.difficulty = ?");
    values.push(difficulty);
  }

  if (search) {
    conditions.push("q.title LIKE ?");
    values.push(`%${search}%`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const [rows] = await pool.execute(
    `SELECT DISTINCT
      q.id,
      q.title,
      q.difficulty,
      q.link,
      q.created_at,
      p.name AS platform,
      s.name AS subject,
      t.name AS topic,
      COALESCE(pr.status, 'Pending') AS status
    FROM questions q
    JOIN platforms p ON p.id = q.platform_id
    JOIN topics t ON t.id = q.topic_id
    JOIN subjects s ON s.id = t.subject_id
    LEFT JOIN progress pr ON pr.question_id = q.id
    ${whereClause}
    ORDER BY q.created_at DESC`,
    values
  );

  return rows;
};

const updateQuestionStatus = async (questionId, status) => {
  await pool.execute(
    `INSERT INTO progress (question_id, status)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE status = VALUES(status), updated_at = CURRENT_TIMESTAMP`,
    [questionId, status]
  );
};

const deleteQuestion = async (questionId) => {
  const [result] = await pool.execute("DELETE FROM questions WHERE id = ?", [questionId]);
  return result.affectedRows;
};

module.exports = {
  createQuestion,
  getQuestions,
  updateQuestionStatus,
  deleteQuestion
};

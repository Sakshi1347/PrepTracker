const pool = require("../db");

const getDashboardStats = async ({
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
    `SELECT
      COUNT(q.id) AS total,
      SUM(CASE WHEN pr.status = 'Solved' THEN 1 ELSE 0 END) AS solved,
      SUM(CASE WHEN pr.status IS NULL OR pr.status = 'Pending' THEN 1 ELSE 0 END) AS pending,
      SUM(CASE WHEN q.difficulty = 'Easy' THEN 1 ELSE 0 END) AS easy,
      SUM(CASE WHEN q.difficulty = 'Medium' THEN 1 ELSE 0 END) AS medium,
      SUM(CASE WHEN q.difficulty = 'Hard' THEN 1 ELSE 0 END) AS hard
    FROM questions q
    JOIN platforms p ON p.id = q.platform_id
    JOIN topics t ON t.id = q.topic_id
    JOIN subjects s ON s.id = t.subject_id
    LEFT JOIN progress pr ON pr.question_id = q.id
    ${whereClause}`,
    values
  );

  return rows[0];
};

module.exports = {
  getDashboardStats
};

const pool = require("../db");

const getSubjects = async () => {
  const [rows] = await pool.execute(
    `SELECT DISTINCT s.id, s.name
     FROM subjects s
     JOIN topics t ON t.subject_id = s.id
     ORDER BY s.name`
  );
  return rows;
};

const getTopicsBySubject = async (subject) => {
  const [rows] = await pool.execute(
    `SELECT DISTINCT t.id, t.name
     FROM topics t
     JOIN subjects s ON s.id = t.subject_id
     WHERE s.name = ?
     ORDER BY t.name`,
    [subject]
  );
  return rows;
};

module.exports = {
  getSubjects,
  getTopicsBySubject
};

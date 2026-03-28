const { getSubjects, getTopicsBySubject } = require("../models/lookupModel");

const listSubjects = async (_req, res) => {
  try {
    const rows = await getSubjects();
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: "Failed to load subjects" });
  }
};

const listTopics = async (req, res) => {
  try {
    const { subject } = req.query;
    if (!subject) {
      return res.status(400).json({ error: "subject is required" });
    }
    const rows = await getTopicsBySubject(subject.trim());
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: "Failed to load topics" });
  }
};

module.exports = {
  listSubjects,
  listTopics
};

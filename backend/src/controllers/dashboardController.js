const { getDashboardStats } = require("../models/dashboardModel");

const parseId = (value) => {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
};

const stats = async (req, res) => {
  try {
    const { platformId, subjectId, topicId, subject, topic, difficulty, search } = req.query;

    const parsedPlatformId = parseId(platformId);
    const parsedSubjectId = parseId(subjectId);
    const parsedTopicId = parseId(topicId);

    if ((platformId && !parsedPlatformId) || (subjectId && !parsedSubjectId) || (topicId && !parsedTopicId)) {
      return res.status(400).json({ error: "platformId, subjectId, topicId must be numbers" });
    }

    const data = await getDashboardStats({
      platformId: parsedPlatformId,
      subjectId: parsedSubjectId,
      topicId: parsedTopicId,
      subject: subject ? subject.trim() : null,
      topic: topic ? topic.trim() : null,
      difficulty,
      search
    });

    return res.json(data);
  } catch (error) {
    return res.status(500).json({ error: "Failed to load dashboard stats" });
  }
};

module.exports = {
  stats
};

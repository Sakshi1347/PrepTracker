const {
  createQuestion,
  getQuestions,
  updateQuestionStatus,
  deleteQuestion
} = require("../models/questionsModel");

const validDifficulties = new Set(["Easy", "Medium", "Hard"]);
const validStatuses = new Set(["Solved", "Pending"]);

const addQuestion = async (req, res) => {
  try {
    const { title, topicId, platformId, difficulty, link } = req.body;

    if (!title || !topicId || !platformId || !difficulty) {
      return res.status(400).json({ error: "title, topicId, platformId, difficulty required" });
    }

    if (!validDifficulties.has(difficulty)) {
      return res.status(400).json({ error: "difficulty must be Easy, Medium, or Hard" });
    }

    const id = await createQuestion({ title, topicId, platformId, difficulty, link });

    return res.status(201).json({
      id,
      title,
      topicId,
      platformId,
      difficulty,
      link: link || null
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to add question" });
  }
};

const parseId = (value) => {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
};

const listQuestions = async (req, res) => {
  try {
    const { platformId, subjectId, topicId, subject, topic, difficulty, search } = req.query;

    if (difficulty && !validDifficulties.has(difficulty)) {
      return res.status(400).json({ error: "difficulty must be Easy, Medium, or Hard" });
    }

    const parsedPlatformId = parseId(platformId);
    const parsedSubjectId = parseId(subjectId);
    const parsedTopicId = parseId(topicId);

    if ((platformId && !parsedPlatformId) || (subjectId && !parsedSubjectId) || (topicId && !parsedTopicId)) {
      return res.status(400).json({ error: "platformId, subjectId, topicId must be numbers" });
    }

    const rows = await getQuestions({
      platformId: parsedPlatformId,
      subjectId: parsedSubjectId,
      topicId: parsedTopicId,
      subject: subject ? subject.trim() : null,
      topic: topic ? topic.trim() : null,
      difficulty,
      search
    });
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch questions" });
  }
};

const setQuestionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !validStatuses.has(status)) {
      return res.status(400).json({ error: "status must be Solved or Pending" });
    }

    await updateQuestionStatus(id, status);
    return res.json({ id: Number(id), status });
  } catch (error) {
    return res.status(500).json({ error: "Failed to update status" });
  }
};

const removeQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await deleteQuestion(id);

    if (!affectedRows) {
      return res.status(404).json({ error: "Question not found" });
    }

    return res.json({ id: Number(id), deleted: true });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete question" });
  }
};

module.exports = {
  addQuestion,
  listQuestions,
  setQuestionStatus,
  removeQuestion
};

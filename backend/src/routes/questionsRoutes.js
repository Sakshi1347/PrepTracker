const express = require("express");
const {
  addQuestion,
  listQuestions,
  setQuestionStatus,
  removeQuestion
} = require("../controllers/questionsController");

const router = express.Router();

router.post("/", addQuestion);
router.get("/", listQuestions);
router.patch("/:id/status", setQuestionStatus);
router.delete("/:id", removeQuestion);

module.exports = router;

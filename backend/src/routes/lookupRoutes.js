const express = require("express");
const { listSubjects, listTopics } = require("../controllers/lookupController");

const router = express.Router();

router.get("/subjects", listSubjects);
router.get("/topics", listTopics);

module.exports = router;

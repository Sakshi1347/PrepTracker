const express = require("express");
const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");
const config = require("./config");
const pool = require("./db");
const questionsRouter = require("./routes/questionsRoutes");
const lookupRouter = require("./routes/lookupRoutes");
const dashboardRouter = require("./routes/dashboardRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const frontendPath = path.join(__dirname, "..", "..", "frontend");
app.use(express.static(frontendPath));

app.get("/", (_req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/questions", async (_req, res) => {
  try {
    const [columns] = await pool.execute(
      "SELECT column_name FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = 'questions'"
    );
    const columnSet = new Set(columns.map((col) => col.column_name));

    if (columnSet.has("platform")) {
      const [rows] = await pool.execute(
        "SELECT id, platform, subject, topic, title, difficulty, link FROM questions ORDER BY id DESC"
      );
      return res.json(rows);
    }

    const [rows] = await pool.execute(
      `SELECT
        q.id,
        p.name AS platform,
        s.name AS subject,
        t.name AS topic,
        q.title,
        q.difficulty,
        q.link
      FROM questions q
      LEFT JOIN platforms p ON p.id = q.platform_id
      LEFT JOIN topics t ON t.id = q.topic_id
      LEFT JOIN subjects s ON s.id = t.subject_id
      ORDER BY q.id DESC`
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch questions" });
  }
});

app.get("/experiences", async (req, res) => {
  try {
    const { company, role } = req.query;
    const conditions = [];
    const values = [];

    if (company) {
      conditions.push("company = ?");
      values.push(company);
    }

    if (role) {
      conditions.push("role = ?");
      values.push(role);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const [rows] = await pool.execute(
      `SELECT DISTINCT id, platform, company, role, experience_level, title, summary, difficulty, link
       FROM interview_experiences
       ${whereClause}
       ORDER BY id DESC`,
      values
    );
    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch experiences" });
  }
});

app.use("/api/questions", questionsRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/lookups", lookupRouter);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});

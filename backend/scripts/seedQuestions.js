const fs = require("fs");
const path = require("path");
const pool = require("../src/db");

const dataPath = path.join(__dirname, "..", "data", "questions.json");
const questions = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

const tableColumnsCache = new Map();

const getTableColumns = async (table) => {
  if (tableColumnsCache.has(table)) {
    return tableColumnsCache.get(table);
  }
  const [rows] = await pool.execute(`SHOW COLUMNS FROM ${table}`);
  tableColumnsCache.set(table, rows);
  return rows;
};

const getOrCreateId = async (table, name, extraColumns = [], extraValues = []) => {
  if (extraColumns.length && extraColumns.length !== extraValues.length) {
    throw new Error(`Mismatched columns for ${table}`);
  }

  const columns = ["name", ...extraColumns];
  const values = [name, ...extraValues];

  const tableColumns = await getTableColumns(table);
  const needsCreatedAt = tableColumns.some(
    (col) => col.Field === "createdAt" && col.Null === "NO" && col.Default === null
  );
  const needsUpdatedAt = tableColumns.some(
    (col) => col.Field === "updatedAt" && col.Null === "NO" && col.Default === null
  );

  if (needsCreatedAt) {
    columns.push("createdAt");
    values.push(new Date());
  }

  if (needsUpdatedAt) {
    columns.push("updatedAt");
    values.push(new Date());
  }

  const placeholders = columns.map(() => "?").join(", ");

  try {
    // Uncomment to debug insert payloads
    // console.log(`Inserting into ${table}:`, columns, values);
    await pool.execute(
      `INSERT IGNORE INTO ${table} (${columns.join(", ")}) VALUES (${placeholders})`,
      values
    );
  } catch (error) {
    console.error(`Insert failed on table ${table} with columns ${columns.join(", ")}`);
    throw error;
  }

  const selectValues = [name, ...extraValues];
  const [rows] = await pool.execute(
    `SELECT id FROM ${table} WHERE name = ? ${extraColumns.length ? `AND ${extraColumns.map((c) => `${c} = ?`).join(" AND ")}` : ""}`,
    selectValues
  );

  return rows[0]?.id;
};

const getCurrentDb = async () => {
  const [rows] = await pool.execute("SELECT DATABASE() AS db");
  return rows[0]?.db;
};

const tableExists = async (db, table) => {
  const [rows] = await pool.execute(
    "SELECT COUNT(*) AS count FROM information_schema.tables WHERE table_schema = ? AND table_name = ?",
    [db, table]
  );
  return rows[0].count > 0;
};

const columnExists = async (db, table, column) => {
  const [rows] = await pool.execute(
    "SELECT COUNT(*) AS count FROM information_schema.columns WHERE table_schema = ? AND table_name = ? AND column_name = ?",
    [db, table, column]
  );
  return rows[0].count > 0;
};

const constraintExists = async (db, table, name) => {
  const [rows] = await pool.execute(
    "SELECT COUNT(*) AS count FROM information_schema.table_constraints WHERE table_schema = ? AND table_name = ? AND constraint_name = ?",
    [db, table, name]
  );
  return rows[0].count > 0;
};

const indexExists = async (db, table, name) => {
  const [rows] = await pool.execute(
    "SELECT COUNT(*) AS count FROM information_schema.statistics WHERE table_schema = ? AND table_name = ? AND index_name = ?",
    [db, table, name]
  );
  return rows[0].count > 0;
};

const createTables = async () => {
  const db = await getCurrentDb();

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS platforms (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(100) NOT NULL UNIQUE
    )`
  );

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS subjects (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(100) NOT NULL UNIQUE
    )`
  );

  const topicsExists = await tableExists(db, "topics");
  if (!topicsExists) {
    await pool.execute(
      `CREATE TABLE topics (
        id INT PRIMARY KEY AUTO_INCREMENT,
        subject_id INT NOT NULL,
        name VARCHAR(120) NOT NULL,
        UNIQUE KEY uniq_subject_topic (subject_id, name),
        CONSTRAINT fk_topics_subject
          FOREIGN KEY (subject_id) REFERENCES subjects(id)
          ON UPDATE CASCADE
          ON DELETE RESTRICT
      )`
    );
  } else {
    const hasSubjectId = await columnExists(db, "topics", "subject_id");
    if (!hasSubjectId) {
      await pool.execute("ALTER TABLE topics ADD COLUMN subject_id INT NULL");
      const [subjects] = await pool.execute("SELECT id FROM subjects ORDER BY id LIMIT 1");
      let defaultSubjectId = subjects[0]?.id;

      if (!defaultSubjectId) {
        const [result] = await pool.execute("INSERT INTO subjects (name) VALUES (?)", ["DSA"]);
        defaultSubjectId = result.insertId;
      }

      await pool.execute("UPDATE topics SET subject_id = ? WHERE subject_id IS NULL", [defaultSubjectId]);
      await pool.execute("ALTER TABLE topics MODIFY subject_id INT NOT NULL");
    }

    const hasUnique = await constraintExists(db, "topics", "uniq_subject_topic");
    if (!hasUnique) {
      await pool.execute("ALTER TABLE topics ADD UNIQUE KEY uniq_subject_topic (subject_id, name)");
    }

    const hasFk = await constraintExists(db, "topics", "fk_topics_subject");
    if (!hasFk) {
      await pool.execute(
        "ALTER TABLE topics ADD CONSTRAINT fk_topics_subject FOREIGN KEY (subject_id) REFERENCES subjects(id) ON UPDATE CASCADE ON DELETE RESTRICT"
      );
    }
  }

  const questionsExists = await tableExists(db, "questions");
  if (!questionsExists) {
    await pool.execute(
      `CREATE TABLE questions (
        id INT PRIMARY KEY AUTO_INCREMENT,
        platform_id INT NOT NULL,
        topic_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        difficulty ENUM('Easy', 'Medium', 'Hard') NOT NULL,
        link VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_questions_platform (platform_id),
        INDEX idx_questions_topic (topic_id),
        INDEX idx_questions_difficulty (difficulty),
        INDEX idx_questions_title (title),
        CONSTRAINT fk_questions_platform
          FOREIGN KEY (platform_id) REFERENCES platforms(id)
          ON UPDATE CASCADE
          ON DELETE RESTRICT,
        CONSTRAINT fk_questions_topic
          FOREIGN KEY (topic_id) REFERENCES topics(id)
          ON UPDATE CASCADE
          ON DELETE RESTRICT
      )`
    );
  } else {
    const requiredColumns = [
      { name: "platform_id", ddl: "ALTER TABLE questions ADD COLUMN platform_id INT NULL" },
      { name: "topic_id", ddl: "ALTER TABLE questions ADD COLUMN topic_id INT NULL" },
      { name: "title", ddl: "ALTER TABLE questions ADD COLUMN title VARCHAR(255) NULL" },
      { name: "difficulty", ddl: "ALTER TABLE questions ADD COLUMN difficulty ENUM('Easy', 'Medium', 'Hard') NULL" },
      { name: "link", ddl: "ALTER TABLE questions ADD COLUMN link VARCHAR(500) NULL" },
      { name: "created_at", ddl: "ALTER TABLE questions ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP" }
    ];

    for (const column of requiredColumns) {
      const exists = await columnExists(db, "questions", column.name);
      if (!exists) {
        await pool.execute(column.ddl);
      }
    }

    const hasPlatformIndex = await indexExists(db, "questions", "idx_questions_platform");
    if (!hasPlatformIndex) {
      await pool.execute("ALTER TABLE questions ADD INDEX idx_questions_platform (platform_id)");
    }

    const hasTopicIndex = await indexExists(db, "questions", "idx_questions_topic");
    if (!hasTopicIndex) {
      await pool.execute("ALTER TABLE questions ADD INDEX idx_questions_topic (topic_id)");
    }

    const hasDifficultyIndex = await indexExists(db, "questions", "idx_questions_difficulty");
    if (!hasDifficultyIndex) {
      await pool.execute("ALTER TABLE questions ADD INDEX idx_questions_difficulty (difficulty)");
    }

    const hasTitleIndex = await indexExists(db, "questions", "idx_questions_title");
    if (!hasTitleIndex) {
      await pool.execute("ALTER TABLE questions ADD INDEX idx_questions_title (title)");
    }

    const hasPlatformFk = await constraintExists(db, "questions", "fk_questions_platform");
    if (!hasPlatformFk) {
      await pool.execute(
        "ALTER TABLE questions ADD CONSTRAINT fk_questions_platform FOREIGN KEY (platform_id) REFERENCES platforms(id) ON UPDATE CASCADE ON DELETE RESTRICT"
      );
    }

    const hasTopicFk = await constraintExists(db, "questions", "fk_questions_topic");
    if (!hasTopicFk) {
      await pool.execute(
        "ALTER TABLE questions ADD CONSTRAINT fk_questions_topic FOREIGN KEY (topic_id) REFERENCES topics(id) ON UPDATE CASCADE ON DELETE RESTRICT"
      );
    }
  }

  const progressExists = await tableExists(db, "progress");
  if (!progressExists) {
    await pool.execute(
      `CREATE TABLE progress (
        id INT PRIMARY KEY AUTO_INCREMENT,
        question_id INT NOT NULL UNIQUE,
        status ENUM('Solved', 'Pending') NOT NULL DEFAULT 'Pending',
        notes TEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_progress_question
          FOREIGN KEY (question_id) REFERENCES questions(id)
          ON UPDATE CASCADE
          ON DELETE CASCADE
      )`
    );
  } else {
    const hasQuestionId = await columnExists(db, "progress", "question_id");
    if (!hasQuestionId) {
      await pool.execute("ALTER TABLE progress ADD COLUMN question_id INT NULL");
    }

    const hasStatus = await columnExists(db, "progress", "status");
    if (!hasStatus) {
      await pool.execute("ALTER TABLE progress ADD COLUMN status ENUM('Solved', 'Pending') NULL");
    }

    const hasUpdated = await columnExists(db, "progress", "updated_at");
    if (!hasUpdated) {
      await pool.execute(
        "ALTER TABLE progress ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
      );
    }

    const hasFk = await constraintExists(db, "progress", "fk_progress_question");
    if (!hasFk) {
      await pool.execute(
        "ALTER TABLE progress ADD CONSTRAINT fk_progress_question FOREIGN KEY (question_id) REFERENCES questions(id) ON UPDATE CASCADE ON DELETE CASCADE"
      );
    }
  }
};

const seed = async () => {
  await createTables();
  const platformMap = new Map();
  const subjectMap = new Map();
  const topicMap = new Map();

  for (const item of questions) {
    try {
      if (!platformMap.has(item.platform)) {
        const id = await getOrCreateId("platforms", item.platform);
        platformMap.set(item.platform, id);
      }

      if (!subjectMap.has(item.subject)) {
        const id = await getOrCreateId("subjects", item.subject);
        subjectMap.set(item.subject, id);
      }

      const topicKey = `${item.subject}::${item.topic}`;
      if (!topicMap.has(topicKey)) {
        const subjectId = subjectMap.get(item.subject);
        const id = await getOrCreateId("topics", item.topic, ["subject_id"], [subjectId]);
        topicMap.set(topicKey, id);
      }

      const platformId = platformMap.get(item.platform);
      const topicId = topicMap.get(topicKey);

      const questionColumnsInfo = await getTableColumns("questions");
      const columnSet = new Set(questionColumnsInfo.map((col) => col.Field));

      const insertColumns = ["platform_id", "topic_id", "title", "difficulty", "link"];
      const insertValues = [
        platformId,
        topicId,
        item.title,
        item.difficulty,
        item.link || null
      ];

      if (columnSet.has("name")) {
        insertColumns.push("name");
        insertValues.push(`${item.title} (${item.platform})`);
      }

      if (columnSet.has("topicId")) {
        insertColumns.push("topicId");
        insertValues.push(topicId);
      }

      if (columnSet.has("createdAt")) {
        insertColumns.push("createdAt");
        insertValues.push(new Date());
      }

      if (columnSet.has("updatedAt")) {
        insertColumns.push("updatedAt");
        insertValues.push(new Date());
      }

      const placeholders = insertColumns.map(() => "?").join(", ");

      await pool.execute(
        `INSERT INTO questions (${insertColumns.join(", ")})
         SELECT ${placeholders}
         WHERE NOT EXISTS (
           SELECT 1 FROM questions WHERE platform_id = ? AND topic_id = ? AND title = ?
         )`,
        [...insertValues, platformId, topicId, item.title]
      );
    } catch (error) {
      console.error("Failed on item:", item);
      throw error;
    }
  }
};

seed()
  .then(() => {
    console.log("Seed completed.");
    return pool.end();
  })
  .catch((error) => {
    console.error("Seed failed:", error.message);
    return pool.end().finally(() => {
      process.exit(1);
    });
  });

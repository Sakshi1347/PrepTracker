const pool = require("../src/db");

const questions = [
  {
    platform: "LeetCode",
    subject: "DSA",
    topic: "Arrays",
    title: "Find Maximum Subarray Sum",
    difficulty: "Medium",
    link: "https://leetcode.com/problems/maximum-subarray/"
  },
  {
    platform: "HackerRank",
    subject: "DSA",
    topic: "Strings",
    title: "Check if Two Strings Are Anagrams",
    difficulty: "Easy",
    link: "https://www.hackerrank.com/challenges/ctci-making-anagrams/problem"
  },
  {
    platform: "GeeksforGeeks",
    subject: "DSA",
    topic: "Linked List",
    title: "Detect Loop in Linked List",
    difficulty: "Easy",
    link: "https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/"
  },
  {
    platform: "LeetCode",
    subject: "DSA",
    topic: "Stack",
    title: "Design Min Stack",
    difficulty: "Medium",
    link: "https://leetcode.com/problems/min-stack/"
  },
  {
    platform: "CodeStudio",
    subject: "DSA",
    topic: "Queue",
    title: "Implement Queue using Stacks",
    difficulty: "Easy",
    link: "https://www.naukri.com/code360/problems/implement-queue-using-stacks_799482"
  },
  {
    platform: "LeetCode",
    subject: "DSA",
    topic: "Binary Search",
    title: "Find First and Last Position of Element in Sorted Array",
    difficulty: "Medium",
    link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"
  },
  {
    platform: "GeeksforGeeks",
    subject: "DSA",
    topic: "Trees",
    title: "Check if Binary Tree is Balanced",
    difficulty: "Easy",
    link: "https://www.geeksforgeeks.org/how-to-determine-if-a-binary-tree-is-balanced/"
  },
  {
    platform: "LeetCode",
    subject: "DSA",
    topic: "Graphs",
    title: "Find Number of Islands",
    difficulty: "Medium",
    link: "https://leetcode.com/problems/number-of-islands/"
  },
  {
    platform: "HackerRank",
    subject: "DSA",
    topic: "Dynamic Programming",
    title: "Calculate Max Array Sum",
    difficulty: "Medium",
    link: "https://www.hackerrank.com/challenges/max-array-sum/problem"
  },
  {
    platform: "LeetCode",
    subject: "DSA",
    topic: "Greedy",
    title: "Find Minimum Number of Arrows to Burst Balloons",
    difficulty: "Medium",
    link: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/"
  }
];

const getIdByName = async (table, name) => {
  const [rows] = await pool.execute(`SELECT id FROM ${table} WHERE name = ?`, [name]);
  return rows[0]?.id;
};

const ensureSubject = async (name) => {
  await pool.execute("INSERT IGNORE INTO subjects (name) VALUES (?)", [name]);
  return getIdByName("subjects", name);
};

const ensurePlatform = async (name) => {
  await pool.execute("INSERT IGNORE INTO platforms (name) VALUES (?)", [name]);
  return getIdByName("platforms", name);
};

const ensureTopic = async (subjectId, topicName) => {
  await pool.execute(
    "INSERT IGNORE INTO topics (subject_id, name, createdAt, updatedAt) VALUES (?, ?, NOW(), NOW())",
    [subjectId, topicName]
  );
  const [rows] = await pool.execute(
    "SELECT id FROM topics WHERE subject_id = ? AND name = ?",
    [subjectId, topicName]
  );
  return rows[0]?.id;
};

const seed = async () => {
  const subjectId = await ensureSubject("DSA");

  for (const q of questions) {
    const platformId = await ensurePlatform(q.platform);
    const topicId = await ensureTopic(subjectId, q.topic);

    await pool.execute(
      `INSERT IGNORE INTO questions
        (platform_id, topic_id, title, difficulty, link, name, topicId, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        platformId,
        topicId,
        q.title,
        q.difficulty,
        q.link,
        `${q.title} (${q.platform})`,
        topicId
      ]
    );
  }
};

seed()
  .then(() => {
    console.log("Practice questions seeded.");
    return pool.end();
  })
  .catch((error) => {
    console.error("Seed failed:", error.message);
    return pool.end().finally(() => process.exit(1));
  });

const pool = require("../src/db");

const experiences = [
  {
    platform: "Glassdoor",
    company: "Amazon",
    role: "SDE 1",
    experience_level: "On-Campus",
    title: "Amazon SDE 1 On-Campus Interview Experience",
    summary:
      "Total 4 rounds: online test, two technical, and HR.\nQuestions covered arrays, trees, and system design basics.\nTechnical rounds included live coding and complexity discussion.\nHR focused on projects and leadership principles.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Google",
    role: "Software Engineer",
    experience_level: "Off-Campus",
    title: "Google Software Engineer Off-Campus Interview Experience",
    summary:
      "Process had 5 rounds: phone screen and 4 onsite loops.\nAsked graph traversal, DP, and hashing questions.\nEmphasis on clean code and edge case handling.\nHiring committee reviewed feedback after onsite.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Microsoft",
    role: "SDE 2",
    experience_level: "1-2 Years Experience",
    title: "Microsoft SDE 2 Lateral Interview Experience",
    summary:
      "Three rounds: two coding and one system design.\nCoding included binary search and string manipulation.\nDesign focused on scalable notification service.\nBehavioral questions on ownership and collaboration.\nFinal result: Selected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Flipkart",
    role: "Backend Developer",
    experience_level: "Off-Campus",
    title: "Flipkart Backend Developer Off-Campus Interview Experience",
    summary:
      "Four rounds: online assessment, two tech, and HR.\nTech rounds covered APIs, SQL joins, and caching.\nOne round included debugging a REST endpoint.\nHR discussed relocation and team fit.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Adobe",
    role: "Frontend Developer",
    experience_level: "Off-Campus",
    title: "Adobe Frontend Developer Off-Campus Interview Experience",
    summary:
      "Three rounds including a UI assignment and two interviews.\nQuestions on JS closures, React state, and CSS layouts.\nLive coding required building a responsive component.\nDiscussion on accessibility and performance.\nFinal result: Rejected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "TCS",
    role: "System Engineer",
    experience_level: "On-Campus",
    title: "TCS System Engineer On-Campus Interview Experience",
    summary:
      "Two rounds: aptitude test and technical interview.\nTechnical focused on OOP basics and DBMS queries.\nAsked about projects and internship tasks.\nHR checked communication and location preference.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Infosys",
    role: "System Engineer",
    experience_level: "On-Campus",
    title: "Infosys System Engineer On-Campus Interview Experience",
    summary:
      "Three rounds: online test, technical, and HR.\nQuestions on arrays, strings, and basic OS concepts.\nTechnical round included writing a simple program.\nHR focused on adaptability and teamwork.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Wipro",
    role: "System Engineer",
    experience_level: "On-Campus",
    title: "Wipro System Engineer On-Campus Interview Experience",
    summary:
      "Two rounds: aptitude and one technical interview.\nAsked about DBMS normalization and basic coding.\nShort discussion on final year project.\nHR verified documents and joining interest.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Deloitte",
    role: "Data Analyst",
    experience_level: "Off-Campus",
    title: "Deloitte Data Analyst Off-Campus Interview Experience",
    summary:
      "Three rounds: assessment, case study, and interview.\nQuestions on SQL, Excel, and basic statistics.\nCase study required insights from a dataset.\nInterview discussed client communication skills.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Accenture",
    role: "Full Stack Developer",
    experience_level: "1-2 Years Experience",
    title: "Accenture Full Stack Developer Lateral Interview Experience",
    summary:
      "Four rounds: coding test, two technical, and HR.\nQuestions on REST APIs, React hooks, and SQL joins.\nOne round included building a small CRUD app.\nHR discussed project alignment and notice period.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Zomato",
    role: "Backend Developer",
    experience_level: "Off-Campus",
    title: "Zomato Backend Developer Off-Campus Interview Experience",
    summary:
      "Three rounds: coding, system design, and manager round.\nCoding focused on graphs and caching problems.\nDesign involved order tracking and ETA updates.\nManager asked about incident handling.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Swiggy",
    role: "SDE 1",
    experience_level: "Off-Campus",
    title: "Swiggy SDE 1 Off-Campus Interview Experience",
    summary:
      "Four rounds: assessment, two technical, HR.\nQuestions on arrays, heaps, and API pagination.\nTechnical round included code review discussion.\nHR covered compensation and joining timeline.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Paytm",
    role: "Software Engineer",
    experience_level: "1-2 Years Experience",
    title: "Paytm Software Engineer Lateral Interview Experience",
    summary:
      "Three rounds: two coding and one design interview.\nQuestions on DP, strings, and SQL optimization.\nDesign was around wallet transaction system.\nBehavioral focused on handling production issues.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Uber",
    role: "SDE 2",
    experience_level: "1-2 Years Experience",
    title: "Uber SDE 2 Lateral Interview Experience",
    summary:
      "Five rounds including one phone and four onsite.\nCoding included interval scheduling and BFS.\nSystem design for ride matching and surge pricing.\nBehavioral assessed ownership and scale experience.\nFinal result: Selected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Ola",
    role: "SDE 1",
    experience_level: "Off-Campus",
    title: "Ola SDE 1 Off-Campus Interview Experience",
    summary:
      "Three rounds: coding test, technical, and HR.\nQuestions on stacks, queues, and string parsing.\nTechnical round included database indexing basics.\nHR discussed relocation and expectations.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "CodeStudio",
    company: "Google",
    role: "Internship",
    experience_level: "Internship",
    title: "Google Internship Interview Experience",
    summary:
      "Four rounds: OA, two technical, and host match.\nQuestions on recursion, trees, and bit manipulation.\nFocus on explaining approach and trade-offs.\nHost match discussed project interests.\nFinal result: Selected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Amazon",
    role: "SDE 1",
    experience_level: "Internship",
    title: "Amazon SDE 1 Internship Interview Experience",
    summary:
      "Three rounds: OA and two technical interviews.\nOA had arrays, strings, and debugging tasks.\nTechnical rounds asked for optimized solutions.\nBehavioral questions on customer obsession.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Microsoft",
    role: "Software Engineer",
    experience_level: "On-Campus",
    title: "Microsoft Software Engineer On-Campus Interview Experience",
    summary:
      "Four rounds: coding test, two tech, HR.\nQuestions on trees, BFS, and hashing.\nOne round included design of an API endpoint.\nHR focused on internship and project impact.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Flipkart",
    role: "SDE 1",
    experience_level: "On-Campus",
    title: "Flipkart SDE 1 On-Campus Interview Experience",
    summary:
      "Three rounds: online test, technical, HR.\nCoding involved sorting, searching, and queues.\nTechnical interview discussed system components.\nHR checked communication and willingness to relocate.\nFinal result: Rejected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Adobe",
    role: "Full Stack Developer",
    experience_level: "Off-Campus",
    title: "Adobe Full Stack Developer Off-Campus Interview Experience",
    summary:
      "Four rounds: assignment, two tech, HR.\nAssignment required building a small dashboard.\nTech rounds on REST, DB schema, and React patterns.\nHR discussed culture fit and growth.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "TCS",
    role: "Data Analyst",
    experience_level: "Off-Campus",
    title: "TCS Data Analyst Off-Campus Interview Experience",
    summary:
      "Two rounds: analytics test and interview.\nQuestions on SQL queries and data cleaning.\nInterview asked about dashboards and KPIs.\nHR discussed location and shift timings.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Infosys",
    role: "Software Engineer",
    experience_level: "Off-Campus",
    title: "Infosys Software Engineer Off-Campus Interview Experience",
    summary:
      "Three rounds: online test, technical, HR.\nTechnical on OOP, arrays, and simple DBMS.\nAsked to explain project architecture.\nHR discussed training and onboarding.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Wipro",
    role: "Software Engineer",
    experience_level: "Off-Campus",
    title: "Wipro Software Engineer Off-Campus Interview Experience",
    summary:
      "Two rounds: aptitude and technical interview.\nQuestions on strings, loops, and basic OS.\nDiscussed internship work and resume projects.\nHR checked flexibility and joining date.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Deloitte",
    role: "Backend Developer",
    experience_level: "1-2 Years Experience",
    title: "Deloitte Backend Developer Lateral Interview Experience",
    summary:
      "Three rounds: coding, system design, manager round.\nCoding on linked list and BFS.\nDesign on audit logging and access control.\nManager round focused on client handling.\nFinal result: Rejected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Accenture",
    role: "Frontend Developer",
    experience_level: "Off-Campus",
    title: "Accenture Frontend Developer Off-Campus Interview Experience",
    summary:
      "Three rounds: JS test, UI task, HR.\nQuestions on DOM, event delegation, and CSS grid.\nUI task required responsive layout and form validation.\nHR discussed project allocation and role expectations.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Zomato",
    role: "SDE 2",
    experience_level: "1-2 Years Experience",
    title: "Zomato SDE 2 Lateral Interview Experience",
    summary:
      "Four rounds: coding, design, manager, HR.\nCoding on graphs, heaps, and LRU cache.\nDesign for restaurant listing and ranking.\nManager round explored incident responses.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Swiggy",
    role: "Full Stack Developer",
    experience_level: "1-2 Years Experience",
    title: "Swiggy Full Stack Developer Lateral Interview Experience",
    summary:
      "Four rounds: assignment, two tech, HR.\nAssignment included building a menu CRUD app.\nTech rounds asked about optimization and caching.\nHR discussed compensation and notice period.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "CodeStudio",
    company: "Paytm",
    role: "Backend Developer",
    experience_level: "Off-Campus",
    title: "Paytm Backend Developer Off-Campus Interview Experience",
    summary:
      "Three rounds: online test, tech, HR.\nQuestions on SQL indexes and API rate limiting.\nTech round had one DP and one string problem.\nHR discussed relocation and expectations.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Uber",
    role: "Software Engineer",
    experience_level: "Off-Campus",
    title: "Uber Software Engineer Off-Campus Interview Experience",
    summary:
      "Five rounds: phone screen and four onsite.\nCoding on graphs, DP, and string parsing.\nSystem design for trip history service.\nBehavioral focused on leadership and trade-offs.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Ola",
    role: "Frontend Developer",
    experience_level: "Internship",
    title: "Ola Frontend Internship Interview Experience",
    summary:
      "Two rounds: JS test and technical interview.\nQuestions on arrays, DOM manipulation, and CSS.\nSmall task to build a responsive card layout.\nHR discussed internship duration and stipend.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Google",
    role: "Data Analyst",
    experience_level: "Off-Campus",
    title: "Google Data Analyst Off-Campus Interview Experience",
    summary:
      "Four rounds: analytics test, two interviews, and case.\nQuestions on SQL, A/B testing, and metrics.\nCase study required funnel analysis insights.\nBehavioral round focused on stakeholder communication.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Amazon",
    role: "Backend Developer",
    experience_level: "1-2 Years Experience",
    title: "Amazon Backend Developer Lateral Interview Experience",
    summary:
      "Four rounds: coding, system design, manager, HR.\nCoding on trees and hash maps with edge cases.\nDesign for inventory and order reconciliation.\nManager round assessed operational readiness.\nFinal result: Selected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Microsoft",
    role: "Frontend Developer",
    experience_level: "Off-Campus",
    title: "Microsoft Frontend Developer Off-Campus Interview Experience",
    summary:
      "Three rounds: UI task, JS coding, HR.\nQuestions on promises, async patterns, and CSS flex.\nUI task focused on pixel-perfect layout.\nHR discussed team fit and growth plans.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "CodeStudio",
    company: "Flipkart",
    role: "SDE 2",
    experience_level: "1-2 Years Experience",
    title: "Flipkart SDE 2 Lateral Interview Experience",
    summary:
      "Four rounds: coding, design, manager, HR.\nCoding on graphs, DP, and heap problems.\nDesign for product recommendation service.\nManager round discussed scalability trade-offs.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Adobe",
    role: "Software Engineer",
    experience_level: "On-Campus",
    title: "Adobe Software Engineer On-Campus Interview Experience",
    summary:
      "Three rounds: online test, technical, HR.\nQuestions on arrays, recursion, and OOP.\nTechnical round included optimizing a solution.\nHR focused on culture and internship experience.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "TCS",
    role: "Software Engineer",
    experience_level: "Off-Campus",
    title: "TCS Software Engineer Off-Campus Interview Experience",
    summary:
      "Two rounds: aptitude test and HR interview.\nQuestions on basic programming and DBMS.\nHR asked about project contributions.\nProcess was quick with same-day result.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Infosys",
    role: "Frontend Developer",
    experience_level: "Internship",
    title: "Infosys Frontend Internship Interview Experience",
    summary:
      "Two rounds: UI task and technical discussion.\nQuestions on HTML semantics and CSS layouts.\nTask included building a responsive navbar.\nHR discussed internship timeline.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Wipro",
    role: "Backend Developer",
    experience_level: "Off-Campus",
    title: "Wipro Backend Developer Off-Campus Interview Experience",
    summary:
      "Three rounds: test, technical, HR.\nQuestions on SQL, API design, and arrays.\nTechnical round included a simple coding task.\nHR covered relocation and joining availability.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "HackerRank",
    company: "Deloitte",
    role: "System Engineer",
    experience_level: "On-Campus",
    title: "Deloitte System Engineer On-Campus Interview Experience",
    summary:
      "Two rounds: aptitude and technical interview.\nQuestions on OS basics and networking fundamentals.\nDiscussed project stack and responsibilities.\nHR verified documents and role expectation.\nFinal result: Selected.",
    difficulty: "Easy",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Accenture",
    role: "Data Analyst",
    experience_level: "Off-Campus",
    title: "Accenture Data Analyst Off-Campus Interview Experience",
    summary:
      "Three rounds: assessment, case, and HR.\nQuestions on SQL joins, pivots, and statistics.\nCase study involved KPI dashboard design.\nHR discussed shifts and project alignment.\nFinal result: Rejected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "GeeksforGeeks",
    company: "Zomato",
    role: "Full Stack Developer",
    experience_level: "Off-Campus",
    title: "Zomato Full Stack Developer Off-Campus Interview Experience",
    summary:
      "Four rounds: assignment, two tech, HR.\nAssignment required building a menu management UI.\nTech rounds on Node APIs, SQL, and caching.\nHR focused on ownership and collaboration.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "LeetCode",
    company: "Swiggy",
    role: "SDE 1",
    experience_level: "On-Campus",
    title: "Swiggy SDE 1 On-Campus Interview Experience",
    summary:
      "Three rounds: OA, technical, HR.\nOA included arrays, strings, and math puzzles.\nTechnical round focused on problem-solving approach.\nHR discussed expectations and team fit.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "CodeStudio",
    company: "Paytm",
    role: "Data Analyst",
    experience_level: "1-2 Years Experience",
    title: "Paytm Data Analyst Lateral Interview Experience",
    summary:
      "Three rounds: SQL test, analytics case, interview.\nCase study on customer retention and churn.\nInterview covered dashboard design and metrics.\nHR discussed notice period and compensation.\nFinal result: Selected.",
    difficulty: "Medium",
    link: "Add Link"
  },
  {
    platform: "Glassdoor",
    company: "Uber",
    role: "Backend Developer",
    experience_level: "Off-Campus",
    title: "Uber Backend Developer Off-Campus Interview Experience",
    summary:
      "Four rounds: coding, design, manager, HR.\nCoding on graphs, caching, and string parsing.\nDesign focused on driver availability service.\nManager asked about debugging production issues.\nFinal result: Rejected.",
    difficulty: "Hard",
    link: "Add Link"
  }
];

const seed = async () => {
  await pool.execute(
    `CREATE TABLE IF NOT EXISTS interview_experiences (
      id INT PRIMARY KEY AUTO_INCREMENT,
      platform VARCHAR(50) NOT NULL,
      company VARCHAR(100) NOT NULL,
      role VARCHAR(100) NOT NULL,
      experience_level VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL UNIQUE,
      summary TEXT NOT NULL,
      difficulty VARCHAR(20) NOT NULL,
      link VARCHAR(255) NOT NULL
    )`
  );

  for (const exp of experiences) {
    await pool.execute(
      `INSERT IGNORE INTO interview_experiences
        (platform, company, role, experience_level, title, summary, difficulty, link)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        exp.platform,
        exp.company,
        exp.role,
        exp.experience_level,
        exp.title,
        exp.summary,
        exp.difficulty,
        exp.link
      ]
    );
  }
};

seed()
  .then(() => {
    console.log("Interview experiences seeded.");
    return pool.end();
  })
  .catch((error) => {
    console.error("Seed failed:", error.message);
    return pool.end().finally(() => process.exit(1));
  });

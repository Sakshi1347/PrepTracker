USE interview_prep;

INSERT IGNORE INTO platforms (name) VALUES
  ('LeetCode'),
  ('GeeksforGeeks'),
  ('HackerRank'),
  ('CodeChef'),
  ('CodeStudio');

INSERT IGNORE INTO subjects (name) VALUES
  ('DSA'),
  ('DBMS'),
  ('Operating System'),
  ('Computer Networks'),
  ('OOPS');

INSERT IGNORE INTO topics (subject_id, name)
SELECT s.id, t.name
FROM subjects s
JOIN (
  SELECT 'DSA' AS subject, 'Arrays' AS name UNION ALL
  SELECT 'DSA', 'Strings' UNION ALL
  SELECT 'DSA', 'Linked List' UNION ALL
  SELECT 'DSA', 'Stack' UNION ALL
  SELECT 'DSA', 'Queue' UNION ALL
  SELECT 'DSA', 'Trees' UNION ALL
  SELECT 'DSA', 'Graphs' UNION ALL
  SELECT 'DSA', 'Dynamic Programming' UNION ALL
  SELECT 'DBMS', 'Normalization' UNION ALL
  SELECT 'Operating System', 'Deadlock' UNION ALL
  SELECT 'Computer Networks', 'TCP/IP' UNION ALL
  SELECT 'OOPS', 'Inheritance'
) t ON t.subject = s.name;

INSERT INTO questions (platform_id, topic_id, title, difficulty, link)
SELECT p.id, t.id, q.title, q.difficulty, q.link
FROM (
  SELECT 'LeetCode' AS platform, 'Arrays' AS topic, 'Two Sum' AS title, 'Easy' AS difficulty, 'https://leetcode.com/problems/two-sum/' AS link UNION ALL
  SELECT 'LeetCode', 'Arrays', 'Best Time to Buy and Sell Stock', 'Easy', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' UNION ALL
  SELECT 'LeetCode', 'Strings', 'Valid Anagram', 'Easy', 'https://leetcode.com/problems/valid-anagram/' UNION ALL
  SELECT 'LeetCode', 'Linked List', 'Reverse Linked List', 'Easy', 'https://leetcode.com/problems/reverse-linked-list/' UNION ALL
  SELECT 'LeetCode', 'Stack', 'Valid Parentheses', 'Easy', 'https://leetcode.com/problems/valid-parentheses/' UNION ALL
  SELECT 'LeetCode', 'Queue', 'Implement Queue using Stacks', 'Easy', 'https://leetcode.com/problems/implement-queue-using-stacks/' UNION ALL
  SELECT 'LeetCode', 'Trees', 'Maximum Depth of Binary Tree', 'Easy', 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' UNION ALL
  SELECT 'LeetCode', 'Graphs', 'Number of Islands', 'Medium', 'https://leetcode.com/problems/number-of-islands/' UNION ALL
  SELECT 'LeetCode', 'Dynamic Programming', 'Longest Increasing Subsequence', 'Medium', 'https://leetcode.com/problems/longest-increasing-subsequence/' UNION ALL
  SELECT 'LeetCode', 'Dynamic Programming', 'Coin Change', 'Medium', 'https://leetcode.com/problems/coin-change/' UNION ALL
  SELECT 'LeetCode', 'Graphs', 'Word Ladder', 'Hard', 'https://leetcode.com/problems/word-ladder/' UNION ALL
  SELECT 'LeetCode', 'Dynamic Programming', 'Edit Distance', 'Hard', 'https://leetcode.com/problems/edit-distance/' UNION ALL
  SELECT 'GeeksforGeeks', 'Arrays', 'Kadane''s Algorithm', 'Medium', 'https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/' UNION ALL
  SELECT 'GeeksforGeeks', 'Strings', 'Longest Common Prefix in an Array', 'Easy', 'https://www.geeksforgeeks.org/longest-common-prefix-in-an-array/' UNION ALL
  SELECT 'GeeksforGeeks', 'Linked List', 'Detect Loop in Linked List', 'Easy', 'https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/' UNION ALL
  SELECT 'GeeksforGeeks', 'Stack', 'Next Greater Element', 'Medium', 'https://www.geeksforgeeks.org/next-greater-element/' UNION ALL
  SELECT 'GeeksforGeeks', 'Queue', 'LRU Cache Implementation', 'Medium', 'https://www.geeksforgeeks.org/lru-cache-implementation/' UNION ALL
  SELECT 'GeeksforGeeks', 'Trees', 'Check for Balanced Tree', 'Easy', 'https://www.geeksforgeeks.org/how-to-determine-if-a-binary-tree-is-balanced/' UNION ALL
  SELECT 'GeeksforGeeks', 'Graphs', 'Detect Cycle in a Directed Graph', 'Medium', 'https://www.geeksforgeeks.org/detect-cycle-in-a-graph/' UNION ALL
  SELECT 'GeeksforGeeks', 'Dynamic Programming', 'Matrix Chain Multiplication', 'Hard', 'https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/' UNION ALL
  SELECT 'HackerRank', 'Arrays', 'Array Manipulation', 'Hard', 'https://www.hackerrank.com/challenges/array-manipulation/problem' UNION ALL
  SELECT 'HackerRank', 'Strings', 'Sherlock and the Valid String', 'Medium', 'https://www.hackerrank.com/challenges/sherlock-and-valid-string/problem' UNION ALL
  SELECT 'HackerRank', 'Linked List', 'Detect a Cycle', 'Easy', 'https://www.hackerrank.com/challenges/detect-whether-a-linked-list-contains-a-cycle/problem' UNION ALL
  SELECT 'HackerRank', 'Stack', 'Balanced Brackets', 'Medium', 'https://www.hackerrank.com/challenges/balanced-brackets/problem' UNION ALL
  SELECT 'HackerRank', 'Queue', 'Down to Zero II', 'Medium', 'https://www.hackerrank.com/challenges/down-to-zero-ii/problem' UNION ALL
  SELECT 'HackerRank', 'Trees', 'Tree: Height of a Binary Tree', 'Easy', 'https://www.hackerrank.com/challenges/tree-height-of-a-binary-tree/problem' UNION ALL
  SELECT 'HackerRank', 'Graphs', 'BFS: Shortest Reach in a Graph', 'Medium', 'https://www.hackerrank.com/challenges/bfsshortreach/problem' UNION ALL
  SELECT 'HackerRank', 'Dynamic Programming', 'Max Array Sum', 'Medium', 'https://www.hackerrank.com/challenges/max-array-sum/problem' UNION ALL
  SELECT 'CodeChef', 'Arrays', 'Missing a Point', 'Easy', 'https://www.codechef.com/problems/POINTS' UNION ALL
  SELECT 'CodeChef', 'Strings', 'Palindromic Substrings', 'Medium', 'https://www.codechef.com/problems/PALINGAM' UNION ALL
  SELECT 'CodeChef', 'Graphs', 'Chef and Roads', 'Medium', 'https://www.codechef.com/problems/ROADS' UNION ALL
  SELECT 'CodeChef', 'Dynamic Programming', 'The Minimum Number Of Moves', 'Hard', 'https://www.codechef.com/problems/MINMOVE' UNION ALL
  SELECT 'CodeStudio', 'Arrays', 'Sort 0 1 2', 'Easy', 'https://www.naukri.com/code360/problems/sort-0-1-2_631055' UNION ALL
  SELECT 'CodeStudio', 'Linked List', 'Merge Two Sorted Linked Lists', 'Easy', 'https://www.naukri.com/code360/problems/merge-two-sorted-linked-lists_800332' UNION ALL
  SELECT 'CodeStudio', 'Stack', 'Next Greater Element', 'Medium', 'https://www.naukri.com/code360/problems/next-greater-element_670312' UNION ALL
  SELECT 'CodeStudio', 'Trees', 'ZigZag Traversal of Binary Tree', 'Medium', 'https://www.naukri.com/code360/problems/zig-zag-traversal-of-binary-tree_920532' UNION ALL
  SELECT 'CodeStudio', 'Dynamic Programming', '0 1 Knapsack', 'Medium', 'https://www.naukri.com/code360/problems/0-1-knapsack_920542' UNION ALL
  SELECT 'LeetCode', 'Normalization', 'Combine Two Tables', 'Easy', 'https://leetcode.com/problems/combine-two-tables/' UNION ALL
  SELECT 'HackerRank', 'Normalization', 'The Report', 'Medium', 'https://www.hackerrank.com/challenges/the-report/problem' UNION ALL
  SELECT 'GeeksforGeeks', 'Deadlock', 'Banker''s Algorithm', 'Medium', 'https://www.geeksforgeeks.org/bankers-algorithm-in-operating-system-2/' UNION ALL
  SELECT 'HackerRank', 'Deadlock', 'Deadlock Detection', 'Hard', 'https://www.hackerrank.com/challenges/deadlock/problem' UNION ALL
  SELECT 'GeeksforGeeks', 'TCP/IP', 'TCP/IP Model', 'Easy', 'https://www.geeksforgeeks.org/tcp-ip-model/' UNION ALL
  SELECT 'GeeksforGeeks', 'TCP/IP', 'Difference between TCP and UDP', 'Easy', 'https://www.geeksforgeeks.org/differences-between-tcp-and-udp/' UNION ALL
  SELECT 'GeeksforGeeks', 'Inheritance', 'Inheritance in C++', 'Easy', 'https://www.geeksforgeeks.org/inheritance-in-c/' UNION ALL
  SELECT 'GeeksforGeeks', 'Inheritance', 'Virtual Functions and Runtime Polymorphism in C++', 'Medium', 'https://www.geeksforgeeks.org/virtual-function-cpp/' UNION ALL
  SELECT 'LeetCode', 'Trees', 'Binary Tree Level Order Traversal', 'Medium', 'https://leetcode.com/problems/binary-tree-level-order-traversal/'
) q
JOIN platforms p ON p.name = q.platform
JOIN topics t ON t.name = q.topic
JOIN subjects s ON s.id = t.subject_id
WHERE NOT EXISTS (
  SELECT 1
  FROM questions existing
  WHERE existing.title = q.title
    AND existing.platform_id = p.id
    AND existing.topic_id = t.id
);

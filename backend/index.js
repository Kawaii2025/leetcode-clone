const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { promisify } = require('util');

const app = express();
const PORT = process.env.PORT || 5001;
const DB_PATH = path.join(__dirname, 'problems.db');

const db = new sqlite3.Database(DB_PATH, async (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log('Connected to the problems database.');
    await initDB();
  }
});

const dbRun = promisify(db.run.bind(db));
const dbAll = promisify(db.all.bind(db));

const initDB = async () => {
  await dbRun(`CREATE TABLE IF NOT EXISTS problems (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    description TEXT NOT NULL
  )`);

  await dbRun(`CREATE TABLE IF NOT EXISTS problem_tags (
    problem_id INTEGER NOT NULL,
    tag TEXT NOT NULL,
    FOREIGN KEY (problem_id) REFERENCES problems(id)
  )`);

  await insertSampleProblems();
};

const insertSampleProblems = async () => {
  const sampleProblems = [
    {
      title: 'Two Sum',
      difficulty: 'Easy',
      description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      tags: ['Array', 'Hash Table']
    },
    {
      title: 'Add Two Numbers',
      difficulty: 'Medium',
      description: 'You are given two non-empty linked lists representing two non-negative integers.',
      tags: ['Linked List', 'Math', 'Recursion']
    },
    {
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      description: 'Given a string s, find the length of the longest substring without repeating characters.',
      tags: ['Hash Table', 'String', 'Sliding Window']
    }
  ];

  const problemStmt = db.prepare('INSERT OR IGNORE INTO problems (id, title, difficulty, description) VALUES (?, ?, ?, ?)');
  const tagStmt = db.prepare('INSERT OR IGNORE INTO problem_tags (problem_id, tag) VALUES (?, ?)');

  for (let index = 0; index < sampleProblems.length; index++) {
    const problem = sampleProblems[index];
    const problemId = index + 1;
    
    await new Promise((resolve, reject) => {
      problemStmt.run([problemId, problem.title, problem.difficulty, problem.description], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    for (const tag of problem.tags) {
      await new Promise((resolve, reject) => {
        tagStmt.run([problemId, tag], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    }
  }

  problemStmt.finalize();
  tagStmt.finalize();
  console.log('Sample problems inserted successfully.');
};

app.use(cors());
app.use(express.json());

app.get('/api/problems', async (req, res) => {
  try {
    const sql = `
      SELECT p.*, GROUP_CONCAT(t.tag) as tags
      FROM problems p
      LEFT JOIN problem_tags t ON p.id = t.problem_id
      GROUP BY p.id
    `;
    const rows = await dbAll(sql, []);
    const problems = rows.map(row => ({
      id: row.id,
      title: row.title,
      difficulty: row.difficulty,
      description: row.description,
      tags: row.tags ? row.tags.split(',') : []
    }));
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

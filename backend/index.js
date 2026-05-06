const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.get('/api/problems', (req, res) => {
  const problems = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      tags: ['Array', 'Hash Table']
    },
    {
      id: 2,
      title: 'Add Two Numbers',
      difficulty: 'Medium',
      description: 'You are given two non-empty linked lists representing two non-negative integers.',
      tags: ['Linked List', 'Math', 'Recursion']
    },
    {
      id: 3,
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      description: 'Given a string s, find the length of the longest substring without repeating characters.',
      tags: ['Hash Table', 'String', 'Sliding Window']
    }
  ];
  res.json(problems);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

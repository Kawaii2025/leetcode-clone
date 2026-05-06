import { useState, useEffect } from 'react';
import './App.css';

const MOCK_PROBLEMS = [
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

function App() {
  const [problems, setProblems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5001/api/problems')
      .then(res => res.json())
      .then(data => setProblems(data))
      .catch(() => setProblems(MOCK_PROBLEMS));
  }, []);

  return (
    <div className="App">
      <header>
        <h1>GapCode</h1>
      </header>
      <main>
        <h2>Problems</h2>
        <div className="problems-list">
          {problems.map(problem => (
            <div key={problem.id} className="problem-card">
              <div className="problem-header">
                <h3>{problem.title}</h3>
                <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
              </div>
              <p>{problem.description}</p>
              <div className="tags">
                {problem.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;

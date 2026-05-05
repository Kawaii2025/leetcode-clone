import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [problems, setProblems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/problems')
      .then(res => res.json())
      .then(data => setProblems(data));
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

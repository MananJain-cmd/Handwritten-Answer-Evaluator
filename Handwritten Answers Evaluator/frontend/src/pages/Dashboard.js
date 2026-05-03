import React from "react";
import { FaUpload, FaBrain, FaCheckCircle } from "react-icons/fa";
import "./Dashboard.css"; 

function Dashboard() {
  return (
    <div className="dashboard">
      
      <section className="hero">
        <h1>Welcome to <span>AnswerEval</span></h1>
        <p>
          Automate the recognition and evaluation of answer sheets with AI-powered 
          accuracy. Save time, reduce manual errors, and ensure fairness in grading.
        </p>
      </section>

      
      <section className="features">
        <div className="feature-card">
          <FaUpload className="icon" />
          <h3>Easy Upload</h3>
          <p>Quickly upload question files, model answers, and handwritten sheets.</p>
        </div>
        <div className="feature-card">
          <FaBrain className="icon" />
          <h3>Smart Recognition</h3>
          <p>AI automatically extracts text from handwritten submissions.</p>
        </div>
        <div className="feature-card">
          <FaCheckCircle className="icon" />
          <h3>Instant Evaluation</h3>
          <p>Compare with model answers and get marks instantly.</p>
        </div>
      </section>

      
      <section className="flowchart">
        <h2>How It Works</h2>
        <div className="flow-steps">
          <div className="flow-step">📄 Upload<br />Files</div>
          <div className="arrow">➡️</div>
          <div className="flow-step">🤖 Recognition</div>
          <div className="arrow">➡️</div>
          <div className="flow-step">📊 Comparison</div>
          <div className="arrow">➡️</div>
          <div className="flow-step">🏆 Results</div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
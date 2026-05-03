import React from "react";
import { useLocation } from "react-router-dom";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

function Results() {
  const location = useLocation();
  const data = location.state?.resultData || JSON.parse(localStorage.getItem("lastResult"));

  if (!data) {
    return <p style={{ color: "red" }}>⚠ No results found. Please upload files first.</p>;
  }

  
  const similarityValue = parseFloat(data.similarityScore);
  const similarityData = [
    { name: "Similarity", value: similarityValue },
    { name: "Difference", value: 100 - similarityValue }
  ];
  const COLORS = ["#4f46e5", "#e5e7eb"];

  return (
    <div className="results-page">
      <h2 className="results-title">Results</h2>

      
      <div className="results-summary">
        <div className="result-card"><h4>Status</h4><p>{data.message}</p></div>
        <div className="result-card"><h4>Similarity</h4><p>{data.similarityScore}%</p></div>
        <div className="result-card"><h4>Marks</h4><p>{data.allocatedMarks}</p></div>
      </div>

      
      <div className="charts">
        
        <div className="chart-card">
          <h4>Answer Similarity</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={similarityData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {similarityData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        
        <div className="chart-card">
          <h4>Marks Distribution</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={[{ name: "Student", Marks: parseInt(data.allocatedMarks), Total: 20 }]}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Marks" fill="#4f46e5" />
              <Bar dataKey="Total" fill="#e5e7eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      
      <div className="comparison-section">
        <h3>Answer Comparison</h3>
        <div className="comparison-boxes">
          <div className="box"><h4>📝 Student Answer</h4><p>{data.extractedText}</p></div>
          <div className="box"><h4>✅ Model Answer</h4><p>{data.predefinedAnswerText}</p></div>
        </div>
      </div>
    </div>
  );
}

export default Results;
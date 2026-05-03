
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";


import Sidebar from "./components/Sidebar";
import Header from "./components/Header";


import Dashboard from "./pages/Dashboard";
import FileUpload from "./pages/FileUpload";
import Results from "./pages/Results";

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <div className="layout">
          <Sidebar />
          <main className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/upload" element={<FileUpload />} />
              <Route path="/results" element={<Results />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
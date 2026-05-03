import React, { useState } from "react";
import axios from "axios";

const FileUpload = () => {
  const [files, setFiles] = useState({});
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  
  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    setFiles((prevFiles) => ({ ...prevFiles, [name]: selectedFiles[0] }));
  };

  
  const handleDrop = (e, name) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    setFiles((prevFiles) => ({ ...prevFiles, [name]: droppedFile }));
  };
  const handleDragOver = (e) => e.preventDefault();

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("question", files["question"]);
    formData.append("predefinedAnswer", files["predefinedAnswer"]);
    formData.append("handwrittenAnswer", files["handwrittenAnswer"]);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResponse(res.data);
    } catch (err) {
      console.error("Error uploading files:", err);
      setError(
        `An error occurred while uploading files: ${
          err.response ? err.response.data.error : err.message
        }`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="upload-form">
        
        {[
          { key: "question", label: "Question File" },
          { key: "predefinedAnswer", label: "Predefined Answer File" },
          { key: "handwrittenAnswer", label: "Handwritten Answer File" },
        ].map((file) => (
          <div
            key={file.key}
            className="form-row dnd-zone"
            onDrop={(e) => handleDrop(e, file.key)}
            onDragOver={handleDragOver}
          >
            <label className="form-label">{file.label}</label>
            <input
              id={file.key}
              type="file"
              name={file.key}
              onChange={handleFileChange}
            />
            <label htmlFor={file.key} className="custom-file-label">
              {files[file.key] ? "Change File" : "Browse or Drop Here"}
            </label>
            {files[file.key] && (
              <span className="file-name">{files[file.key].name}</span>
            )}
          </div>
        ))}

        
        <p className="upload-hint">
  💡 Tip: Upload your Question File, Predefined Model Answer, and a Handwritten Answer Sheet.  
  The system will analyze them and generate results instantly.
</p>
<button 
  type="submit" 
  disabled={isLoading} 
  className="button-primary upload-btn">
  {isLoading ? "Uploading…" : "Upload Files"}
</button>
      </form>

      
      {error && <div className="error-box">{error}</div>}

      
      {response && (
        <div className="results-card">
          <h2>Results</h2>
          <table className="results-table">
            <tbody>
              <tr>
                <th>Message</th>
                <td>{response.message}</td>
              </tr>
              <tr>
                <th>Extracted Text</th>
                <td>
                  <pre>{response.extractedText}</pre>
                </td>
              </tr>
              <tr>
                <th>Predefined Answer</th>
                <td>
                  <pre>{response.predefinedAnswerText}</pre>
                </td>
              </tr>
              <tr>
                <th>Similarity Score</th>
                <td>{response.similarityScore}</td>
              </tr>
              <tr>
                <th>Allocated Marks</th>
                <td>{response.allocatedMarks}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
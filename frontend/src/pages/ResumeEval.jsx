import React, { useState } from 'react';

function ResumeEval() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const resp = await fetch('http://127.0.0.1:8000/api/v1/resume/analyze', {
        method: 'POST',
        body: formData
      });
      if (!resp.ok) {
         throw new Error("API request failed. Is the backend running and API key set?");
      }
      const data = await resp.json();
      setResult(data.analysis);
    } catch (err) {
      console.error(err);
      setError("Error: Could not connect to the backend server. Please make sure the API key is valid and the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-eval">
      <h1>AI Resume Evaluator</h1>
      <div className="glass card" style={{marginBottom: '2rem'}}>
        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])} 
          style={{marginBottom: '1rem'}}
        />
        <br />
        <button 
          className="btn btn-primary" 
          onClick={handleUpload}
          disabled={loading || !file}
        >
          {loading ? 'Analyzing...' : 'Upload & Analyze Resume'}
        </button>
      </div>

      {error && (
        <div className="glass card" style={{marginBottom: '2rem', borderLeft: '4px solid #ef4444'}}>
          <p style={{color: '#fca5a5'}}>{error}</p>
        </div>
      )}

      {result && (
        <div className="glass card result-area">
          <h3>AI Analysis Result</h3>
          <pre style={{whiteSpace: 'pre-wrap', color: 'var(--text-muted)'}}>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default ResumeEval;

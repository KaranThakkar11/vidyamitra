import React, { useState } from 'react';

function Roadmap() {
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState(null);
  const [error, setError] = useState(null);

  const generateRoadmap = async () => {
    setLoading(true);
    setError(null);
    setRoadmap(null);
    try {
      const resp = await fetch('http://127.0.0.1:8000/api/v1/career/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume_text: 'Sample Resume Content', target_role: role })
      });
      if (!resp.ok) throw new Error("API request failed.");
      const data = await resp.json();
      setRoadmap(data.roadmap);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch roadmap. Is your backend server running and API key configured?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="roadmap">
      <h1>Personalized Upskilling Roadmap</h1>
      <div className="glass card">
        <label>Target Role:</label>
        <input 
          type="text" 
          value={role} 
          onChange={(e) => setRole(e.target.value)} 
          placeholder="e.g. Data Scientist" 
          className="glass" 
          style={{margin: '0 1rem', padding: '5px'}}
        />
        <button className="btn btn-primary" onClick={generateRoadmap} disabled={loading || !role}>
          {loading ? 'Generating...' : 'Get Roadmap'}
        </button>
      </div>

      {error && (
        <div className="glass card" style={{marginTop: '2rem', borderLeft: '4px solid #ef4444'}}>
          <p style={{color: '#fca5a5'}}>{error}</p>
        </div>
      )}

      {roadmap && (
        <div className="glass card" style={{marginTop: '2rem'}}>
          <h3>Your 6-Month Plan</h3>
          <pre style={{whiteSpace: 'pre-wrap', color: 'var(--text-muted)'}}>{roadmap}</pre>
        </div>
      )}
    </div>
  );
}

export default Roadmap;

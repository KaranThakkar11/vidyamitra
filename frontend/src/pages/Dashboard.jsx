import React from 'react';

function Dashboard({ setActiveTab }) {
  return (
    <div className="dashboard">
      <h1>Welcome back, Career Explorer</h1>
      <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Your AI-powered career journey starts here.</p>
      
      <div className="dashboard-grid">
        <div className="card glass">
          <h3>Resume Health</h3>
          <p>Scan your resume for AI-driven insights and skill gap analysis.</p>
          <button className="btn btn-primary" style={{marginTop: '1rem'}} onClick={() => setActiveTab('resume')}>Start Scan</button>
        </div>
        <div className="card glass">
          <h3>Mock Interviews</h3>
          <p>Practice with our AI interviewer and get real-time feedback.</p>
          <button className="btn btn-primary" style={{marginTop: '1rem'}} onClick={() => setActiveTab('interview')}>Practice Now</button>
        </div>
        <div className="card glass">
          <h3>Career Roadmap</h3>
          <p>Map out your path to a new role with personalized learning.</p>
          <button className="btn btn-primary" style={{marginTop: '1rem'}} onClick={() => setActiveTab('roadmap')}>View Path</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

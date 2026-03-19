import React, { useState } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';
import ResumeEval from './pages/ResumeEval';
import Interview from './pages/Interview';
import Roadmap from './pages/Roadmap';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'resume': return <ResumeEval />;
      case 'interview': return <Interview />;
      case 'roadmap': return <Roadmap />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-layout">
      <nav className="sidebar glass">
        <div className="logo">
          <h2>VidyaMitra</h2>
        </div>
        <ul className="nav-links">
          <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>Dashboard</li>
          <li className={activeTab === 'resume' ? 'active' : ''} onClick={() => setActiveTab('resume')}>Resume AI</li>
          <li className={activeTab === 'interview' ? 'active' : ''} onClick={() => setActiveTab('interview')}>Mock Interview</li>
          <li className={activeTab === 'roadmap' ? 'active' : ''} onClick={() => setActiveTab('roadmap')}>Career Roadmap</li>
        </ul>
      </nav>
      <main className="content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;

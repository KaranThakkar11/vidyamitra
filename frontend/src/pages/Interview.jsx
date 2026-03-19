import React, { useState } from 'react';

function Interview() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(null);

  const [inputText, setInputText] = useState('');

  const startInterview = async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch('http://127.0.0.1:8000/api/v1/interview/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job_title: 'Software Engineer', level: 'Mid-level' })
      });
      if (!resp.ok) throw new Error("API request failed.");
      const data = await resp.json();
      setMessages([{ role: 'ai', content: data.message }]);
      setStarted(true);
    } catch (err) {
      console.error(err);
      setError("Failed to start the interview. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;
    const newMessages = [...messages, { role: 'user', content: inputText }];
    setMessages(newMessages);
    setInputText('');
    setLoading(true);

    try {
      const resp = await fetch('http://127.0.0.1:8000/api/v1/interview/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: newMessages })
      });
      if (!resp.ok) throw new Error("API request failed.");
      const data = await resp.json();
      setMessages([...newMessages, { role: 'ai', content: data.message }]);
    } catch (err) {
      console.error(err);
      setError("Failed to generate response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="interview">
      <h1>AI Interview Simulator</h1>
      
      {error && (
        <div className="glass card" style={{marginBottom: '1rem', borderLeft: '4px solid #ef4444'}}>
          <p style={{color: '#fca5a5'}}>{error}</p>
        </div>
      )}

      {!started ? (
        <div className="glass card">
          <p>Ready to practice for your Software Engineer interview?</p>
          <button className="btn btn-primary" onClick={startInterview} disabled={loading}>
            {loading ? 'Initializing AI...' : 'Start Mock Interview'}
          </button>
        </div>
      ) : (
        <div className="chat glass card">
          <div className="messages-history" style={{height: '400px', overflowY: 'auto', marginBottom: '1rem', padding: '1rem'}}>
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`} style={{marginBottom: '1rem', textAlign: m.role === 'ai' ? 'left' : 'right'}}>
                <div className={`msg-content glass`} style={{padding: '10px', borderRadius: '10px', display: 'inline-block', maxWidth: '80%'}}>
                  <strong>{m.role === 'ai' ? 'Interviewer' : 'You'}:</strong>
                  <p>{m.content}</p>
                </div>
              </div>
            ))}
            {loading && <p style={{color: 'var(--text-muted)'}}>Interviewer is thinking...</p>}
          </div>
          <div className="input-area" style={{display: 'flex', gap: '1rem'}}>
            <input 
              type="text" 
              placeholder="Type your response..." 
              className="glass" 
              style={{padding: '12px', flex: 1, border: 'none', color: 'white'}} 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="btn btn-primary" onClick={handleSend} disabled={loading}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Interview;

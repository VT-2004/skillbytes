import React, { useEffect, useState } from 'react';
import { getStats } from '../services/api';

const Dashboard = ({ onBack }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getStats().then(res => setStats(res.data));
  }, []);

  if (!stats) return <div>Loading Analytics...</div>;

  const cardStyle = {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '15px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    textAlign: 'center'
  };

  return (
    <div>
      <button onClick={onBack} style={{ marginBottom: '20px' }}>← Back to Quiz</button>
      <h2 style={{ color: '#008069' }}>Quiz Analytics</h2>
      
      <div style={cardStyle}>
        <div style={{ fontSize: '12px', color: 'gray' }}>DAILY ACTIVE USERS</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.dau}</div>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: '12px', color: 'gray' }}>QUESTIONS SERVED</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.questions_served}</div>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: '12px', color: 'gray' }}>QUESTIONS ANSWERED</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.questions_answered}</div>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: '12px', color: 'gray' }}>AVG RESPONSE TIME</div>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#008069' }}>{stats.avg_response_time}</div>
      </div>
    </div>
  );
};

export default Dashboard;
import { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        try {
          const res = await axios.get('http://localhost:3001/api/auth/getUserDetails', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(res.data);
        } catch (err) {
          console.error(err);
        }
      }
    };
    fetchUser();
  }, []);

  return (
    <div>
      <div style={{marginBottom: '3rem'}}>
        <h1 className="welcomeMessage">Welcome back, {user?.name || 'Explorer'}!</h1>
        <p style={{color: 'var(--text-dim)', fontSize: '1.1rem'}}>Here's your progress overview for today.</p>
      </div>
      
      <div className="dashboard-grid">
        <div className="card">
          <h3 className="card-title">🎥 Interactive Learning</h3>
          <p style={{color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Watch immersive training videos and high-resolution media.</p>
          <div style={{
            height: '180px', 
            background: 'linear-gradient(45deg, #1e293b, #0f172a)', 
            borderRadius: '1rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            border: '1px solid var(--glass-border)',
            position: 'relative'
          }}>
             <span style={{fontSize: '3rem'}}>▶️</span>
             <div style={{position: 'absolute', bottom: '10px', left: '10px', right: '10px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px'}}>
               <div style={{width: '60%', height: '100%', background: 'var(--primary)', borderRadius: '2px'}}></div>
             </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">📝 Active Assignments</h3>
          <p style={{color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>3 items require your attention this week.</p>
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            <div style={{background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--glass-border)'}}>
              <span style={{color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 'bold'}}>DUE TOMORROW</span>
              <p style={{marginTop: '0.25rem'}}>Advanced React Hooks Quiz</p>
            </div>
            <div style={{background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--glass-border)'}}>
              <span style={{color: 'var(--secondary)', fontSize: '0.8rem', fontWeight: 'bold'}}>PENDING</span>
              <p style={{marginTop: '0.25rem'}}>Responsive Design Layout</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">🚀 Skill Progression</h3>
          <div className="progress-container">
             <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem'}}>
               <span style={{fontWeight: '600'}}>Fullstack Development</span>
               <span style={{color: 'var(--primary)'}}>82%</span>
             </div>
             <div className="progress-bg">
               <div className="progress-fill" style={{width: '82%'}}></div>
             </div>
          </div>
          <div style={{marginTop: '2rem', display: 'flex', gap: '1rem'}}>
             <div style={{flex: 1, textAlign: 'center', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '1rem'}}>
               <h4 style={{fontSize: '1.5rem'}}>14</h4>
               <span style={{fontSize: '0.75rem', color: 'var(--text-dim)'}}>TASKS</span>
             </div>
             <div style={{flex: 1, textAlign: 'center', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '1rem'}}>
               <h4 style={{fontSize: '1.5rem'}}>5</h4>
               <span style={{fontSize: '0.75rem', color: 'var(--text-dim)'}}>BADGES</span>
             </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">📄 Smart Resume</h3>
          <p style={{color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Update your profile to match current industry demands.</p>
          <div style={{
            border: '2px dashed var(--glass-border)',
            borderRadius: '1rem',
            padding: '2rem',
            textAlign: 'center',
            cursor: 'pointer',
            transition: '0.3s'
          }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} 
             onMouseOut={e => e.currentTarget.style.borderColor = 'var(--glass-border)'}>
            <span style={{fontSize: '2rem', display: 'block', marginBottom: '0.5rem'}}>📤</span>
            <span style={{fontSize: '0.8rem'}}>Drop your PDF here</span>
          </div>
          <button className="submitButton" style={{marginTop: '1.5rem', width: '100%'}}>Analyze Skills</button>
        </div>

        <div className="card">
          <h3 className="card-title">🎨 Design Lab</h3>
          <p style={{color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Showcase your latest UI/UX prototypes.</p>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem'}}>
            <div style={{aspectRatio: '1', background: 'linear-gradient(135deg, #4c1d95, #7c3aed)', borderRadius: '0.75rem'}}></div>
            <div style={{aspectRatio: '1', background: 'linear-gradient(135deg, #831843, #db2777)', borderRadius: '0.75rem'}}></div>
          </div>
          <button className="submitButton" style={{marginTop: '1.5rem', width: '100%', background: 'rgba(255,255,255,0.05)', boxShadow: 'none', border: '1px solid var(--glass-border)'}}>Explore Lab</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

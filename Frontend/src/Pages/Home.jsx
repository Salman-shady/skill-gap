const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <p style={{marginTop: '1rem', fontSize: '1.2rem', color: 'var(--text-muted)'}}>
        Welcome to the Skill Gap platform. Bridge your skills with industry demands.
      </p>
      <div style={{marginTop: '2rem', padding: '3rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '1.5rem', color: 'white', textAlign: 'center'}}>
        <h2>Empowering Your Career Growth</h2>
        <p style={{marginTop: '1rem'}}>Access curated courses, real-time tasks, and expert feedback.</p>
      </div>
    </div>
  );
};

export default Home;

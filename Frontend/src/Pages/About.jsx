const About = () => {
  return (
    <div>
      <h1>About Us</h1>
      <p style={{marginTop: '1rem', lineHeight: '1.6'}}>
        Skill Gap is dedicated to providing high-quality educational resources and practical assignments 
        to help students and professionals excel in their chosen fields.
      </p>
      <div style={{marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem'}}>
        <div className="card">
          <h4>Mission</h4>
          <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>To close the divide between education and industry skills.</p>
        </div>
        <div className="card">
          <h4>Vision</h4>
          <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>A world where every learner is industry-ready.</p>
        </div>
        <div className="card">
          <h4>Values</h4>
          <p style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Integrity, Innovation, and Impact.</p>
        </div>
      </div>
    </div>
  );
};

export default About;

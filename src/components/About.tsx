import '../styles/about.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" alt="Gym Interior" />
          </div>
          <div className="about-content">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>Who <span>We Are</span></h2>
            <p>Parallel Lifestyle is not just a gym; it's a sanctuary for those who demand excellence. We combine cutting-edge technology with world-class coaching to help you unlock your true potential.</p>
            <p>Our philosophy is simple: Train hard, recover smart, and live better. Whether you're an elite athlete or just starting your journey, we provide the environment you need to succeed.</p>
            
            <div className="stats">
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Access</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Trainers</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>Results</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

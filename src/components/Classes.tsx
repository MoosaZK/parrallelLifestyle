import '../styles/classes.css';

export default function Classes() {
  const classesData = [
    {
      title: 'Strength',
      desc: 'Build raw power and muscle with our comprehensive strength training programs.',
      img: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Cardio',
      desc: 'Push your endurance to the limit with high-intensity interval training.',
      img: 'https://images.unsplash.com/photo-1517963879466-e1b54ebd6694?q=80&w=2069&auto=format&fit=crop'
    },
    {
      title: 'Yoga',
      desc: 'Find balance and flexibility in our serene yoga studio sessions.',
      img: 'https://images.unsplash.com/photo-1599447421405-0c325d26d77e?q=80&w=2069&auto=format&fit=crop'
    }
  ];

  return (
    <section id="classes" className="classes">
      <div className="container">
        <h2 className="section-title">Our <span>Classes</span></h2>
        <div className="classes-grid">
          {classesData.map((cls, index) => (
            <div key={index} className="class-card">
              <img src={cls.img} alt={cls.title} />
              <div className="class-overlay">
                <h3>{cls.title}</h3>
                <p>{cls.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

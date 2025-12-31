import Link from 'next/link';
import '../styles/hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Redefine Your <span>Limits</span></h1>
        <p>Experience a premium fitness journey tailored to your lifestyle. State-of-the-art equipment, expert trainers, and a community that pushes you forward.</p>
        <Link href="#contact" className="btn">Start Your Journey</Link>
      </div>
    </section>
  );
}

import Link from 'next/link';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">Parallel<span>Lifestyle</span></div>
          <div className="social-links">
            <Link href="#">Instagram</Link>
            <Link href="#">Twitter</Link>
            <Link href="#">Facebook</Link>
          </div>
        </div>
        <div className="copyright">
          &copy; {new Date().getFullYear()} Parallel Lifestyle. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

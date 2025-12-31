"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import '../styles/header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link href="/" className="logo">
          Parallel<span>Lifestyle</span>
        </Link>

        <button
          className={`mobile-menu-toggle ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul className="nav-links">
            <li><Link href="#home" className="nav-link" onClick={closeMobileMenu}>Home</Link></li>
            <li><Link href="#about" className="nav-link" onClick={closeMobileMenu}>About</Link></li>
            <li><Link href="#classes" className="nav-link" onClick={closeMobileMenu}>Classes</Link></li>
            <li><Link href="#contact" className="nav-link" onClick={closeMobileMenu}>Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

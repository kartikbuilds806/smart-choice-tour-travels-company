"use client";
import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Fleet', href: '#vehicles' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          <div className="flex items-center">
            <Link href="/" className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-[var(--color-primary-dark)]' : 'text-white'}`}>
              SMART <span className="text-[var(--color-accent-gold)]">CHOICE</span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-semibold transition-colors hover:text-[var(--color-accent-gold)] ${isScrolled ? 'text-gray-800' : 'text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            <a href="#booking" className="bg-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold-hover)] text-white px-6 py-2 rounded-full font-bold transition-all shadow-lg transform hover:scale-105">
              Book Now
            </a>
          </nav>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`${isScrolled ? 'text-gray-900' : 'text-white'} p-2 focus:outline-none`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl flex flex-col items-center py-6 space-y-6 animate-fade-in">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[var(--color-primary-dark)] hover:text-[var(--color-accent-gold)]"
            >
              {link.name}
            </Link>
          ))}
          <a onClick={() => setMobileMenuOpen(false)} href="#booking" className="bg-[var(--color-accent-gold)] text-white px-8 py-3 rounded-full font-bold shadow-md w-3/4 text-center">
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}

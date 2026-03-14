import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import resume from '../images/jiggy.pdf';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-gradient select-none">
          Jigyasha<span className="text-white">.</span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-slate-300 hover:text-white hover:scale-105 transition-all duration-300 font-medium"
            >
              {link}
            </a>
          ))}
          <a 
            href={resume}
            download="jiggy.pdf"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass hover:bg-white/10 text-white transition-all duration-300 text-sm font-medium border border-white/20"
          >
            Resume
            <Download size={14} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white hover:text-purple-400 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-nav flex flex-col items-center py-6 space-y-6">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-slate-300 hover:text-white text-lg font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a 
            href={resume}
            download="jiggy.pdf"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Resume
            <Download size={18} />
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

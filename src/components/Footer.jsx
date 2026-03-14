import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0f172a]/80 backdrop-blur-lg pt-12 pb-8 px-6 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a href="#home" className="text-2xl font-bold text-gradient mb-2 select-none">
            Jigyasha<span className="text-white">.</span>
          </a>
          <p className="text-slate-400 text-sm">
            Building digital experiences with passion and creativity.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="https://github.com/JigyashaGautam" className="text-slate-400 hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/jigyashagautam/" className="text-slate-400 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors">
            <Twitter size={20} />
          </a>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 text-center text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Jigyasha. All rights reserved.</p>
        <p>Built with React & Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;

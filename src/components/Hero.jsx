import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import mypic from '../images/mypic.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 mt-10 md:mt-0">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="inline-block px-4 py-2 glass rounded-full text-purple-300 font-medium text-sm mb-2 animate-bounce">
            👋 Welcome to my portfolio
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <br/>
            <span className="text-gradient">Jigyasha</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-400 font-medium">
            Software Tester
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto md:mx-0 text-lg leading-relaxed">
            I ensure quality and reliability in web applications. Passionate about software testing, automation, and delivering bug-free digital experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4 flex-wrap">
            <a href="#projects" className="group glass text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
              View Projects
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="px-8 py-4 rounded-full font-medium flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white transition-all duration-300 shadow-lg shadow-purple-500/25">
              Contact Me
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex-1 flex justify-center md:justify-end relative">
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-3xl opacity-30 animate-pulse delay-75"></div>
            <div className="relative w-full h-full p-2 glass-card rounded-full z-10 flex items-center justify-center overflow-hidden">
              <img 
                src={mypic} 
                alt="Jigyasha Profile" 
                className="w-full h-full object-cover rounded-full border-4 border-white/10"
              />
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -bottom-6 -left-6 glass-card px-6 py-3 rounded-full flex items-center gap-2 z-20 animate-[bounce_3s_infinite]">
              <span className="text-2xl">✨</span>
              <span className="font-semibold text-slate-200">Creative</span>
            </div>
            <div className="absolute -top-6 -right-6 glass-card px-6 py-3 rounded-full flex items-center gap-2 z-20 animate-[bounce_4s_infinite]">
              <span className="text-2xl">💻</span>
              <span className="font-semibold text-slate-200">Developer</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

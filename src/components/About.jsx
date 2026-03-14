import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all duration-500"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
        
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center">
          About <span className="text-gradient">Me</span>
        </h2>
        
        <div className="space-y-6 text-slate-300 text-lg leading-relaxed relative z-10">
          <p>
            Hello! I'm an enthusiastic Software Tester with a strong passion for ensuring 
            modern and intuitive web applications run flawlessly. I love finding edge cases and refining 
            software so users have simple, reliable, and functional experiences.
          </p>
          <p>
            My journey in web development started with a curiosity about how things work on the internet. 
            Over time, I've honed my skills in front-end and back-end technologies, allowing me to take 
            a project from conceptualization to deployment.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, contributing to open-source, 
            or finding inspiration in everyday design. Let's create something amazing together!
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

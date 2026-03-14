import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Tax Assistant Log API',
    date: 'Feb 2025 - Mar 2025',
    description: 'Built a Tax assistant API to log, track, and manage Tax, Gst, and tax-related queries. Implemented data validation and custom error handling to ensure robustness and quick checking. Containerized the application.',
    tech: ['HTML', 'CSS', 'Javascript', 'Python'],
    github: 'https://github.com/JigyashaGautam'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass-card flex flex-col h-full group p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <span className="text-sm font-medium text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  {project.date}
                </span>
              </div>
              
              <p className="text-slate-400 flex-grow mb-6">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/10">
                <a href={project.github} className="text-slate-300 hover:text-white flex items-center gap-2 transition-colors">
                  <Github size={20} />
                  <span>Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

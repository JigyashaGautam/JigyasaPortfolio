import React from 'react';
import { TestTube, Bot, Server, Bug, Code, Database } from 'lucide-react';

const skills = [
  { name: 'Manual Testing', icon: <TestTube size={48} className="text-purple-400" />, level: '95%' },
  { name: 'Automation Testing', icon: <Bot size={48} className="text-blue-400" />, level: '85%' },
  { name: 'API Testing', icon: <Server size={48} className="text-emerald-400" />, level: '90%' },
  { name: 'Bug Tracking & Jira', icon: <Bug size={48} className="text-red-400" />, level: '95%' },
  { name: 'C++ / Java / Python', icon: <Code size={48} className="text-yellow-400" />, level: '80%' },
  { name: 'MySQL / Database', icon: <Database size={48} className="text-sky-400" />, level: '85%' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          My <span className="text-gradient">Skills</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="glass-card p-6 flex flex-col items-center justify-center gap-4 group"
            >
              <div className="group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
              
              <div className="w-full bg-slate-800 rounded-full h-2 mt-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import React from 'react';
import { motion } from 'framer-motion';
const skills = [{
  name: 'React',
  level: 90,
  color: 'from-cyan-400 to-blue-500'
}, {
  name: 'TypeScript',
  level: 85,
  color: 'from-blue-400 to-indigo-500'
}, {
  name: 'Node.js',
  level: 80,
  color: 'from-green-400 to-teal-500'
}, {
  name: 'Next.js',
  level: 75,
  color: 'from-slate-400 to-slate-600'
}, {
  name: 'Tailwind CSS',
  level: 95,
  color: 'from-cyan-400 to-sky-500'
}, {
  name: 'JavaScript',
  level: 80,
  color: 'from-pink-400 to-purple-500'
},];
const technologies = ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Node.js', 'BootStrap', 'Next.js', 'Tailwind CSS', 'Git', 'Redux', 'React Testing Library', 'Figma'];
const SkillsSection = () => {
  return <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(74,222,222,0.15),transparent_50%)] pointer-events-none"></div>
      <div className="container mx-auto px-6">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} viewport={{
        once: true
      }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto"></div>
          <p className="text-white/70 mt-6 max-w-2xl mx-auto">
            I've worked with a range of technologies in the web development
            world, from front-end to design.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="space-y-8">
            <h3 className="text-xl font-semibold mb-6">
              Technical Proficiency
            </h3>
            <div className="space-y-6">
              {skills.map((skill, index) => <div key={index} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-white/70">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div initial={{
                  width: 0
                }} whileInView={{
                  width: `${skill.level}%`
                }} transition={{
                  duration: 1,
                  delay: index * 0.1
                }} viewport={{
                  once: true
                }} className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}></motion.div>
                  </div>
                </div>)}
            </div>
          </motion.div>
          <motion.div initial={{
          opacity: 0,
          x: 30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }}>
            <h3 className="text-xl font-semibold mb-6">
              Technologies I Work With
            </h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.3,
              delay: index * 0.05
            }} viewport={{
              once: true
            }} className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 text-sm hover:bg-white/20 transition-all">
                  {tech}
                </motion.div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default SkillsSection;
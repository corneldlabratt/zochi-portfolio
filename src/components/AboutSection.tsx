import React from 'react';
import Portrait from '../img/profile-pics.jpg'
import { motion } from 'framer-motion';
import useResumeUrl from '../utils/useResumeUrl';
import { CodeIcon, GlobeIcon, HeartIcon, LightbulbIcon } from 'lucide-react';
const AboutSection = () => {
  return <section id="about" className="py-20 relative">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto"></div>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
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
        }}>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden backdrop-blur-md bg-white/10 border border-white/10 p-4">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img src={Portrait} alt="Developer portrait" className="w-full object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 blur-3xl opacity-40"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 blur-3xl opacity-40"></div>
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
        }} className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              I'm{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-purple-400 text-transparent bg-clip-text">
                Onyekpe Cornelius
              </span>
              , a Front-end Developer
            </h3>
            <p className="text-white/80 leading-relaxed">
              With over 3 years of experience in web development, I specialize
              in creating modern, responsive, and user-friendly applications.
              I'm passionate about clean code, intuitive design, and building
              solutions that solve real-world problems.
            </p>
            <p className="text-white/80 leading-relaxed">
              I started my journey in web development during my college days,
              building small projects and learning new technologies.
              Over the years, I've honed my skills in React, TypeScript, and
              modern CSS frameworks. When I'm not coding, I enjoy exploring new
              tech trends, contributing to open-source projects, and sharing my
              knowledge with the developer community.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[{
              icon: <CodeIcon className="w-5 h-5" />,
              label: 'Clean Code'
            }, {
              icon: <GlobeIcon className="w-5 h-5" />,
              label: 'Responsive Design'
            }, {
              icon: <LightbulbIcon className="w-5 h-5" />,
              label: 'Creative Solutions'
            }, {
              icon: <HeartIcon className="w-5 h-5" />,
              label: 'Passion for UX'
            }].map((item, index) => <div key={index} className="flex items-center gap-2 text-white/80">
                  <div className="p-1.5 mb-7 bg-white/10 backdrop-blur-md rounded-md border border-white/10">
                    {item.icon}
                  </div>
                  <span className="text-sm mb-7">{item.label}</span>
                </div>)}
            </div>
            {(() => {
              const resumeUrl = useResumeUrl();
              if (resumeUrl) return <motion.a href={resumeUrl} download whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl text-white font-medium hover:bg-white/20 transition-all border border-white/10">
                Download Resume
              </motion.a>;
              return <button title="Place resume.pdf in public/ or src/assets/ to enable download" disabled className="px-6 py-3 mt-6 bg-white/5 backdrop-blur-md rounded-xl text-white/60 font-medium transition-all border border-white/10 cursor-not-allowed">
                Resume unavailable
              </button>;
            })()}
          </motion.div>
        </div>
      </div>
    </section>;
};
export default AboutSection;
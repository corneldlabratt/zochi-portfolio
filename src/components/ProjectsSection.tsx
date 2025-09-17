import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLinkIcon, GithubIcon } from 'lucide-react';
import manage from '../img/manage.png'
import adcalc from '../img/ad-calc.png'
import blog from '../img/blog.png'
const projects = [{
  id: 1,
  title: 'Zochi Manage',
  description: 'A landing page simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.',
  image: manage,
  tags: ['HTML', 'CSS', 'Tailwins CSS', 'Git'],
  link: 'https://zochicodes-manage-19mf.vercel.app/',
  github: 'https://github.com/corneldlabratt/zochicodes-manage'
}, {
  id: 2,
  title: 'Advanced Calculator',
  description: 'A sleek and modern calculator app built with Javascript, featuring a user-friendly interface and advanced functionalities for seamless calculations.',
  image: adcalc,
  tags: ['HTML', 'CSS', 'Javascript', 'Git'],
  link: 'https://advanced-calc-tau.vercel.app/',
  github: 'https://github.com/corneldlabratt/advanced-calc'
}, {
  id: 3,
  title: 'Mini Blog',
  description: 'A mini blog featuring short and practical posts on web development, design, and personal growth. Bite-sized insights to inspire learning and creativity.',
  image: blog,
  tags: ['HTML', 'CSS', 'JavaScript', 'Git'],
  link: 'https://cornel-blog.vercel.app/',
  github: 'https://github.com/corneldlabratt/cornel-blog'
}, {
  id: 4,
  title: 'Zochi Manage',
  description: 'A landing page simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.',
  image: manage,
  tags: ['HTML', 'CSS', 'Tailwins CSS', 'Git'],
  link: 'https://zochicodes-manage-19mf.vercel.app/',
  github: 'https://github.com/corneldlabratt/zochicodes-manage'
}];
const categories = ['All', 'React', 'Javascript', 'Next.js'];
const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredProjects = activeCategory === 'All' ? projects : projects.filter(project => project.tags.includes(activeCategory));
  return <section id="projects" className="py-20 relative">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto"></div>
          <p className="text-white/70 mt-6 max-w-2xl mx-auto">
            Here are some of my recent projects. Each one is carefully crafted
            with attention to detail and user experience.
          </p>
        </motion.div>
        <div className="flex justify-center mb-12 overflow-x-auto pb-4">
          <div className="flex space-x-2">
            {categories.map(category => <button key={category} onClick={() => setActiveCategory(category)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === category ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-white' : 'bg-white/10 backdrop-blur-md border border-white/10 text-white/80 hover:bg-white/20'}`}>
                {category}
              </button>)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map(project => <motion.div key={project.id} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} viewport={{
          once: true
        }} className="group">
              <div className="rounded-3xl overflow-hidden backdrop-blur-md bg-white/10 border border-white/10 hover:bg-white/15 transition-all duration-300">
                <div className="relative overflow-hidden">
                  <div className="aspect-video overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="flex space-x-3">
                      <a href={project.github} className="p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all">
                        <GithubIcon size={18} />
                      </a>
                      <a href={project.link} className="p-2 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all">
                        <ExternalLinkIcon size={18} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/70 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => <span key={index} className="px-3 py-1 bg-white/5 backdrop-blur-md rounded-full text-xs border border-white/10">
                        {tag}
                      </span>)}
                  </div>
                </div>
              </div>
            </motion.div>)}
        </div>
        <div className="text-center mt-12">
          <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl text-white font-medium hover:bg-white/20 transition-all border border-white/10">
            View All Projects
          </motion.button>
        </div>
      </div>
    </section>;
};
export default ProjectsSection;
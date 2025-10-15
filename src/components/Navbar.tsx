import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import useResumeUrl from '../utils/useResumeUrl';
import { MenuIcon, XIcon } from 'lucide-react';
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [{
    name: 'Home',
    href: '#hero'
  }, {
    name: 'About',
    href: '#about'
  }, {
    name: 'Skills',
    href: '#skills'
  }, {
    name: 'Projects',
    href: '#projects'
  }, {
    name: 'Contact',
    href: '#contact'
  }];
  const resumeUrl = useResumeUrl();

  return <header className={`fixed top-0 left-0 p-3 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
      <div className={`mx-auto px-6 py-2 max-w-7xl transition-all duration-300 ${isScrolled ? 'backdrop-blur-lg bg-transparent/20' : ''} rounded-2xl ${isScrolled ? 'shadow-lg' : ''}`}>
        <div className="flex items-center justify-between">
          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.5
        }} className="flex items-center">
            <a href="#hero" className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-purple-400 text-transparent bg-clip-text">
              Zochi_dev
            </a>
          </motion.div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => <a key={link.name} href={link.href} className="text-sm font-medium text-white/80 hover:text-white transition-colors relative group">
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-300 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>)}
            {resumeUrl ? <motion.a href={resumeUrl} download whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-xl text-white font-medium hover:bg-white/20 transition-all border border-white/10">
              Resume
            </motion.a> : <span className="px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-xl text-white/60 font-medium transition-all border border-white/10">Resume</span>}
          </nav>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-full bg-white/10 backdrop-blur-lg">
              {isMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="md:hidden py-4">
            <div className="flex flex-col space-y-4 backdrop-blur-lg bg-black/70 rounded-2xl p-4">
              {navLinks.map(link => <a key={link.name} href={link.href} className="text-base font-medium text-white/80 hover:text-white transition-colors px-2 py-1.5" onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </a>)}
              {resumeUrl ? <a href={resumeUrl} download className="mt-2 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-xl text-white font-medium hover:bg-white/20 transition-all border border-white/10 text-left">
                Resume
              </a> : <span className="mt-2 px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-xl text-white/60 font-medium transition-all border border-white/10 text-left">Resume</span>}
            </div>
          </motion.div>}
      </div>
    </header>;
};
export default Navbar;
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="py-12 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8">
          <div className="mb-6 md:mb-0">
            <a href="#hero" className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-purple-400 text-transparent bg-clip-text">
              Zochi_dev
            </a>
            <p className="text-white/60 mt-2">
              Creating digital experiences that matter.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-4 mb-4">
              <motion.a target='_blank' rel="noopener noreferrer" href="https://github.com/corneldlabratt" whileHover={{
              scale: 1.1
            }} className="p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
                <GithubIcon size={18} />
              </motion.a>
              <motion.a target='_blank' rel="noopener noreferrer" href="https://www.linkedin.com/in/onyekpe-cornelius/" whileHover={{
              scale: 1.1
            }} className="p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
                <LinkedinIcon size={18} />
              </motion.a>
              <motion.a target='_blank' rel="noopener noreferrer" href="https://x.com/corneldlabrat" whileHover={{
              scale: 1.1
            }} className="p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
                <TwitterIcon size={18} />
              </motion.a>
            </div>
            <p className="text-white/60 text-sm">
              © {currentYear} Onyekpe Cornelius. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;
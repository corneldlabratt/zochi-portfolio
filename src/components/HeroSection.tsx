import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownIcon, GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';
const HeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles: {
      x: number;
      y: number;
      radius: number;
      color: string;
      speedX: number;
      speedY: number;
    }[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        color: `rgba(255, 255, 255, ${Math.random() * 0.3})`,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25
      });
    }
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
      });
      requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20">
    <canvas ref={canvasRef} className="absolute inset-0 z-0"></canvas>
    <div className="container mx-auto px-6 z-10 relative">
      <div className="flex flex-col items-center text-center">
        <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="mb-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-sm font-medium mb-6">
            Front-end Developer
          </div>
        </motion.div>
        <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Creating digital{' '}
          <span className="bg-gradient-to-r from-cyan-300 to-purple-400 text-transparent bg-clip-text">
            experiences
          </span>{' '}
          that matter
        </motion.h1>
        <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.4
        }} className="text-lg md:text-xl text-white/70 max-w-2xl mb-10">
          I'm a passionate web developer focused on creating intuitive,
          responsive, and accessible web applications using modern
          technologies.
        </motion.p>
        <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.6
        }} className="flex flex-col sm:flex-row gap-4">
          <motion.button whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} onClick={() => {
            const section = document.getElementById("projects");
            if (section) {
              section.scrollIntoView({ behavior: "smooth" });
            }
          }} className="px-8 py-3.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl text-white font-medium hover:from-cyan-500 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/20">
            View My Work
          </motion.button>
          <motion.button whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} onClick={() => {
            const section = document.getElementById("contact");
            if (section) {
              section.scrollIntoView({ behavior: "smooth" });
            }
          }} className="px-8 py-3.5 bg-white/10 backdrop-blur-md rounded-xl text-white font-medium hover:bg-white/20 transition-all border border-white/10">
            Contact Me
          </motion.button>
        </motion.div>
        <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.8
        }} className="mt-16 flex items-center gap-6">
          <a target='_blank' rel="noopener noreferrer" href="https://github.com/corneldlabratt" className="p-2.5 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
            <GithubIcon size={20} />
          </a>
          <a target='_blank' rel="noopener noreferrer" href="https://www.linkedin.com/in/onyekpe-cornelius/" className="p-2.5 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
            <LinkedinIcon size={20} />
          </a>
          <a target='blank' rel="noopener noreferrer" href="https://x.com/corneldlabrat" className="p-2.5 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
            <TwitterIcon size={20} />
          </a>
        </motion.div>
      </div>
    </div>
    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
      <a href="#about" className="p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
        <ArrowDownIcon size={20} />
      </a>
    </div>
  </section>;
};
export default HeroSection;
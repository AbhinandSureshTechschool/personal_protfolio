import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { useTypewriter } from '../../hooks/useTypewriter';
import { portfolioData } from '../../lib/data';
import profileImage from "../../assets/profileImage_1.png"

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const roles = [
  'Software Developer',
  'Technical Trainer',
  'Full-Stack Engineer',
  'Mentor & Educator',
  'Problem Solver',
];

export default function Hero() {
  const typedText = useTypewriter(roles, 75, 40, 2200);
  const { name, about } = portfolioData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Radial glow behind content */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full opacity-[0.04] blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #9b6dff 0%, #4f8ef7 50%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        {/* LEFT: Text */}
        <motion.div
          className="flex-1 flex flex-col gap-6 text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent-purple/20 text-sm text-[#94a3b8]">
              <Sparkles size={14} className="text-accent-purple" />
              <span>Available for new opportunities</span>
            </div>
          </motion.div>

          {/* Name reveal */}
          <motion.div variants={itemVariants}>
            <h1 className="font-display font-bold leading-none">
              <span className="block text-[#6b7c9e] text-lg font-body font-normal tracking-widest mb-2 font-mono">
                Hello, I'm
              </span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white">
                {name.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    className={`inline-block mr-4 ${i === 1 ? 'gradient-text' : ''}`}
                    initial={{ opacity: 0, y: 40, rotateX: -20 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4 + i * 0.15,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ transformOrigin: 'bottom' }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>
          </motion.div>

          {/* Typewriter */}
          <motion.div variants={itemVariants} className="h-10 flex items-center justify-center lg:justify-start">
            <span className="font-display text-xl sm:text-2xl font-medium text-[#94a3b8]">
              {typedText}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-0.5 h-6 bg-accent-blue ml-1 align-middle"
              />
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-[#6b7c9e] max-w-xl leading-relaxed mx-auto lg:mx-0"
          >
            {portfolioData.bio}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(79,142,247,0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl text-white font-medium bg-gradient-to-r from-accent-blue to-accent-purple text-sm tracking-wide"
            >
              Let's Work Together
            </motion.a>
            <motion.a
              href={about.resume}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl text-white font-medium glass border border-[#1a2035] hover:border-accent-blue/40 text-sm tracking-wide transition-colors"
            >
              View Resume
            </motion.a>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 justify-center lg:justify-start"
          >
            <span className="text-xs text-[#3a4a6a] font-mono tracking-wider">FIND ME ON</span>
            <div className="flex gap-3">
              {[
                { icon: Github, href: about.github, label: 'GitHub' },
                { icon: Linkedin, href: about.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${about.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[#6b7c9e] hover:text-white hover:border-accent-blue/30 transition-all"
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT: Profile image */}
        <motion.div
          className="flex-shrink-0 relative"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan opacity-20 blur-2xl scale-110" />

          {/* Rotating border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-1 rounded-3xl"
            style={{
              background: 'conic-gradient(from 0deg, #4f8ef7, #9b6dff, #22d3ee, #4f8ef7)',
              opacity: 0.3,
            }}
          />

          {/* Image container */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden glass border border-white/10">
            {/* Placeholder avatar */}
           <img src={profileImage} alt="" className='opacity-50' />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </div>

          {/* Floating stat chips */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-8 glass border border-accent-blue/20 rounded-xl px-4 py-2.5 flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-mono text-white/80">Available Now</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -top-4 -right-6 glass border border-accent-purple/20 rounded-xl px-4 py-2.5"
          >
            <span className="text-xs font-mono gradient-text font-medium">20+ Projects</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#3a4a6a]"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

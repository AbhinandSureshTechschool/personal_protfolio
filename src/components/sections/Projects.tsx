import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';
import chatBuzz from "../../assets/chatBuzz.png";
import hireHub from "../../assets/hireHub.png";

const images = [chatBuzz, hireHub]

export default function Projects() {
  const { projects } = portfolioData;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>Work Showcase</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            Featured{' '}
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-[#6b7c9e] max-w-2xl"
          >
            A selection of projects I've built — from full-stack applications to developer tools.
          </motion.p>
        </div>

        {/* Featured projects */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl overflow-hidden border border-[#1a2035] hover:border-white/10 transition-all"
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, ${project.color}80, transparent)` }}
              />

              {/* Mock image / preview area */}
              <div
                className="h-48 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${project.color}10 0%, #0f1320 100%)` }}
              >
                <img src={images[project.id - 1]} alt=""/>
            
                
                <div className="absolute top-4 right-4 flex gap-2">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-9 h-9 rounded-lg glass border border-[#1a2035] flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors"
                  >
                    <Github size={16} />
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-9 h-9 rounded-lg glass border border-[#1a2035] flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors"
                  >
                    <ExternalLink size={16} />
                  </motion.a>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span
                    className="px-2.5 py-1 rounded-md text-xs font-mono font-medium"
                    style={{ background: `${project.color}20`, color: project.color }}
                  >
                    Featured
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-1">
                  <span className="text-xs font-mono text-[#6b7c9e]">{project.tagline}</span>
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-3 group-hover:text-white/90 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#6b7c9e] leading-relaxed mb-5">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-[#94a3b8] glass border border-[#1a2035]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other projects */}
        <div className="grid sm:grid-cols-2 gap-4">
          {others.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group glass rounded-2xl p-6 border border-[#1a2035] hover:border-white/10 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-mono text-[#6b7c9e] block mb-1">{project.tagline}</span>
                  <h3 className="font-display font-bold text-white text-lg">{project.title}</h3>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg glass border border-[#1a2035] flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors">
                    <Github size={14} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg glass border border-[#1a2035] flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors">
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <p className="text-sm text-[#6b7c9e] leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded text-xs font-mono text-[#6b7c9e] glass border border-[#1a2035]">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href={portfolioData.about.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl glass border border-[#1a2035] hover:border-accent-blue/30 text-[#94a3b8] hover:text-white text-sm font-medium transition-all group"
          >
            <Github size={18} />
            See more on GitHub
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

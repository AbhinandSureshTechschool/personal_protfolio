import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';

type SkillCategory = 'frontend' | 'backend' | 'database' | 'tools' | 'teaching';

const tabs: { key: SkillCategory; label: string; emoji: string }[] = [
  { key: 'frontend', label: 'Frontend', emoji: '🎨' },
  { key: 'backend', label: 'Backend', emoji: '⚙️' },
  { key: 'database', label: 'Database', emoji: '🗄️' },
  { key: 'tools', label: 'Tools', emoji: '🔧' },
  { key: 'teaching', label: 'Teaching', emoji: '🎓' },
];

const barColors: Record<SkillCategory, string> = {
  frontend: 'from-accent-blue to-accent-cyan',
  backend: 'from-accent-purple to-accent-blue',
  database: 'from-accent-cyan to-accent-blue',
  tools: 'from-accent-pink to-accent-purple',
  teaching: 'from-accent-purple to-accent-pink',
};

export default function Skills() {
  const [active, setActive] = useState<SkillCategory>('frontend');
  const skills = portfolioData.skills[active];

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>Technical Expertise</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            Skills &{' '}
            <span className="gradient-text">Capabilities</span>
          </motion.h2>
        </div>

        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                active === tab.key
                  ? 'text-white'
                  : 'text-[#6b7c9e] hover:text-white/70 glass border border-[#1a2035]'
              }`}
            >
              {active === tab.key && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 border border-accent-blue/30"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.emoji}</span>
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-5 border border-[#1a2035] hover:border-white/10 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display font-semibold text-white text-sm">{skill.name}</span>
                  <span className="text-xs font-mono text-[#6b7c9e]">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#1a2035] overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${barColors[active]}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Tech icons row (decorative) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 pt-12 border-t border-[#1a2035]"
        >
          <p className="text-xs font-mono text-[#3a4a6a] tracking-widest text-center mb-6">
            ALSO FAMILIAR WITH
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'HTML5', 'CSS3', 'JavaScript', 'Git', 'Webpack', 'Vite',
              'Jest', 'Cypress', 'Nginx', 'Ubuntu', 'Bash', 'VS Code', 'Cloudinary',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#6b7c9e] glass border border-[#1a2035] hover:border-white/10 hover:text-white/80 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

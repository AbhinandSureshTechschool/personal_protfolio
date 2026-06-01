import { motion } from 'framer-motion';
import { MapPin, Mail, Code, GraduationCap } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  const { about, stats } = portfolioData;

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>About Me</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            Developer &{' '}
            <span className="gradient-text-warm">Educator</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Summary */}
          <div className="space-y-8">
            <motion.p
              custom={0}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-lg text-[#94a3b8] leading-relaxed"
            >
              {about.summary}
            </motion.p>

            {/* Journey cards */}
            <div className="space-y-4">
              {[
                {
                  icon: Code,
                  title: 'Developer Journey',
                  text: about.devJourney,
                  color: '#4f8ef7',
                  delay: 1,
                },
                {
                  icon: GraduationCap,
                  title: 'Trainer Journey',
                  text: about.trainerJourney,
                  color: '#9b6dff',
                  delay: 2,
                },
              ].map(({ icon: Icon, title, text, color, delay }) => (
                <motion.div
                  key={title}
                  custom={delay}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 border border-[#1a2035] hover:border-white/10 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-white mb-2">{title}</h3>
                      <p className="text-sm text-[#6b7c9e] leading-relaxed">{text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact info */}
            <motion.div
              custom={3}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2 text-sm text-[#6b7c9e]">
                <MapPin size={14} className="text-accent-blue" />
                {about.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6b7c9e]">
                <Mail size={14} className="text-accent-purple" />
                {about.email}
              </div>
            </motion.div>
          </div>

          {/* Right: Stats grid */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="glass rounded-2xl p-6 border border-[#1a2035] hover:border-accent-purple/20 transition-all group cursor-default"
                >
                  <div className="font-display text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-[#6b7c9e]">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* What I offer */}
            <motion.div
              custom={4}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass rounded-2xl p-6 border border-[#1a2035]"
            >
              <h3 className="font-display font-semibold text-white mb-4 text-sm tracking-wider uppercase">
                What I Bring
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Clean, maintainable code', icon: '⚡' },
                  { label: 'Full-stack expertise', icon: '🔧' },
                  { label: 'Strong communication', icon: '🗣️' },
                  { label: 'Teaching & mentorship', icon: '🎓' },
                  { label: 'Pragmatic problem-solving', icon: '🎯' },
                  { label: 'Team collaboration', icon: '🤝' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 text-sm text-[#94a3b8]">
                    <span className="text-base">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

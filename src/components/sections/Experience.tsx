import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>Career Timeline</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            Work{' '}
            <span className="gradient-text">Experience</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue via-accent-purple to-transparent origin-top"
            style={{ transform: 'translateX(-50%)' }}
          />

          <div className="space-y-12">
            {experience.map((exp, i) => {
              const isLeft = i % 2 === 0;
              const Icon = exp.type === 'dev' ? Briefcase : GraduationCap;
              const color = exp.type === 'dev' ? '#4f8ef7' : '#9b6dff';

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-start gap-8 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Desktop: spacer */}
                  <div className="hidden lg:block flex-1" />

                  {/* Timeline node */}
                  <div className="relative flex-shrink-0 z-10">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center border"
                      style={{
                        background: `${color}15`,
                        borderColor: `${color}40`,
                        boxShadow: `0 0 20px ${color}20`,
                      }}
                    >
                      <Icon size={20} style={{ color }} />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 lg:max-w-md">
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      className="glass rounded-2xl p-6 border border-[#1a2035] hover:border-white/10 transition-all"
                    >
                      <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                        <div>
                          <h3 className="font-display font-bold text-white text-lg">{exp.role}</h3>
                          <p className="text-sm font-medium" style={{ color }}>{exp.company}</p>
                        </div>
                        <span className="px-3 py-1 rounded-lg text-xs font-mono text-[#6b7c9e] glass border border-[#1a2035]">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-sm text-[#6b7c9e] leading-relaxed mb-4">{exp.description}</p>

                      <div className="space-y-2">
                        {exp.highlights.map((h) => (
                          <div key={h} className="flex items-center gap-2.5 text-xs text-[#94a3b8]">
                            <CheckCircle2 size={14} style={{ color, flexShrink: 0 }} />
                            {h}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

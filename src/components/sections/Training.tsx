import { motion } from 'framer-motion';
import { Users, Clock, BarChart3, ChevronRight } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';

export default function Training() {
  const { training } = portfolioData;

  return (
    <section id="training" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 right-0 h-px opacity-30"
          style={{ background: 'linear-gradient(90deg, transparent, #9b6dff, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-30"
          style={{ background: 'linear-gradient(90deg, transparent, #4f8ef7, transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>Education & Mentorship</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            Training &{' '}
            <span className="gradient-text-warm">Mentorship</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-[#6b7c9e] max-w-2xl"
          >
            I'm passionate about knowledge transfer. Here's what I teach and how I help developers grow.
          </motion.p>
        </div>

        {/* Impact stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {training.highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 border border-[#1a2035] hover:border-accent-purple/20 transition-all text-center"
            >
              <span className="text-3xl block mb-2">{item.icon}</span>
              <div className="font-display text-3xl font-bold gradient-text-warm mb-1">{item.value}</div>
              <div className="text-xs text-[#6b7c9e]">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Course cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {training.courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group glass rounded-2xl p-6 border border-[#1a2035] hover:border-accent-purple/20 transition-all relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

              <span className="text-3xl block mb-4">{course.icon}</span>
              <h3 className="font-display font-bold text-white text-sm leading-tight mb-2">
                {course.title}
              </h3>
              <p className="text-xs text-[#6b7c9e] leading-relaxed mb-5">{course.description}</p>

              <div className="space-y-2 border-t border-[#1a2035] pt-4">
                <div className="flex items-center gap-2 text-xs text-[#6b7c9e]">
                  <Users size={12} className="text-accent-purple" />
                  <span>{course.students} students</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#6b7c9e]">
                  <Clock size={12} className="text-accent-blue" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#6b7c9e]">
                  <BarChart3 size={12} className="text-accent-cyan" />
                  <span>{course.level}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs text-accent-purple opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ChevronRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Approach block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass rounded-2xl p-8 border border-accent-purple/20 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent" />
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display font-bold text-white text-xl mb-3">My Teaching Philosophy</h3>
              <p className="text-[#6b7c9e] text-sm leading-relaxed">
                I believe the best way to learn software development is by building real things. Every course and workshop I run is project-driven, industry-aligned, and packed with the kind of context you only get from experience. I don't just teach syntax — I teach how to think like an engineer.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Project-Based', desc: 'Learn by building' },
                { label: 'Industry-Aligned', desc: 'Real-world standards' },
                { label: 'Hands-On Labs', desc: 'Practice over theory' },
                { label: '1-on-1 Support', desc: 'Personalized guidance' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white/[0.03] p-3 border border-[#1a2035]">
                  <div className="text-xs font-semibold text-white mb-0.5">{item.label}</div>
                  <div className="text-xs text-[#6b7c9e]">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

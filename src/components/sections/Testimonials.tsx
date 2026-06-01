import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';

export default function Testimonials() {
  const { testimonials } = portfolioData;

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>Social Proof</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            What People{' '}
            <span className="gradient-text">Say</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`group glass rounded-2xl p-6 border border-[#1a2035] hover:border-white/10 transition-all relative overflow-hidden flex flex-col ${
                i === 0 ? 'lg:mt-8' : i === 2 ? 'lg:mt-4' : ''
              }`}
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={12} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-6 flex-1">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#1a2035]">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-display font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-[#6b7c9e]">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

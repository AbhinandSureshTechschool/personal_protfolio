import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';
import { portfolioData } from '../../lib/data';

export default function Footer() {
  const { about } = portfolioData;

  return (
    <footer className="relative border-t border-[#1a2035] bg-[#030508]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span className="font-display font-bold text-white">[YOUR INITIALS]</span>
            </div>
            <p className="text-sm text-[#6b7c9e] text-center md:text-left max-w-xs">
              Software Developer & Technical Trainer — building and teaching with passion.
            </p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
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
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-[#6b7c9e] hover:text-white hover:border-accent-blue/30 transition-colors"
                aria-label={label}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.a
            href="#"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-sm text-[#6b7c9e] hover:text-white transition-colors"
          >
            <ArrowUp size={16} />
            Back to top
          </motion.a>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1a2035] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6b7c9e]">
            © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

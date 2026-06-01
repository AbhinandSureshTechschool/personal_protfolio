import { motion } from 'framer-motion';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <span className="w-6 h-px bg-accent-blue" />
      <span className="section-label">{children}</span>
    </motion.div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, CheckCircle } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import { portfolioData } from '../../lib/data';

export default function Contact() {
  const { about } = portfolioData;
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        access_key: "c84960a2-7129-4621-b193-05fc38683942",
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }),
    });

    const result = await response.json();

    if (result.success) {
      setSent(true);
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  };
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #4f8ef7 30%, #9b6dff 70%, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <SectionLabel className="justify-center">Get In Touch</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white"
          >
            Let's{' '}
            <span className="gradient-text">Connect</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-[#6b7c9e] max-w-xl mx-auto"
          >
            Whether you have a project in mind, need training for your team, or just want to say hello — I'd love to hear from you.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Availability banner */}
            <div className="glass rounded-2xl p-6 border border-green-500/20 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <div className="text-sm font-medium text-white">Currently Available</div>
                <div className="text-xs text-[#6b7c9e] mt-0.5">Open to freelance, contracts, and full-time roles</div>
              </div>
            </div>

            {/* Contact methods */}
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: about.email, href: `mailto:${about.email}`, color: '#4f8ef7' },
                { icon: Github, label: 'GitHub', value: about.github, href: about.github, color: '#94a3b8' },
                { icon: Linkedin, label: 'LinkedIn', value: about.linkedin, href: about.linkedin, color: '#0ea5e9' },
                { icon: MapPin, label: 'Location', value: about.location, href: '#', color: '#9b6dff' },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href !== '#' ? '_blank' : undefined}
                  rel={href !== '#' ? 'noopener noreferrer' : undefined}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 p-4 rounded-xl glass border border-[#1a2035] hover:border-white/10 transition-all group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <div className="text-xs text-[#6b7c9e] font-mono">{label}</div>
                    <div className="text-sm text-[#94a3b8] group-hover:text-white transition-colors truncate max-w-[260px]">
                      {value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-[#1a2035] space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'name', label: 'Name', placeholder: 'Your name', type: 'text' },
                  { name: 'email', label: 'Email', placeholder: 'your@email.com', type: 'email' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-mono text-[#6b7c9e] mb-2 tracking-wider uppercase">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0d14] border border-[#1a2035] text-white placeholder-[#3a4a6a] text-sm focus:outline-none focus:border-accent-blue/50 transition-colors"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-mono text-[#6b7c9e] mb-2 tracking-wider uppercase">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#0a0d14] border border-[#1a2035] text-white placeholder-[#3a4a6a] text-sm focus:outline-none focus:border-accent-blue/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#6b7c9e] mb-2 tracking-wider uppercase">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or inquiry..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#0a0d14] border border-[#1a2035] text-white placeholder-[#3a4a6a] text-sm focus:outline-none focus:border-accent-blue/50 transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(79,142,247,0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl font-medium text-white bg-gradient-to-r from-accent-blue to-accent-purple flex items-center justify-center gap-2 text-sm"
              >
                {sent ? (
                  <>
                    <CheckCircle size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

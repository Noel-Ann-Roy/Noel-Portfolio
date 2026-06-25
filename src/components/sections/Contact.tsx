import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Github, Linkedin, Code2, Layers, ExternalLink, Phone } from 'lucide-react';

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'noelannroy2006@gmail.com',
    href: 'mailto:noelannroy2006@gmail.com',
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20 hover:border-red-500/40',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7736548096',
    href: 'tel:+917736548096',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20 hover:border-green-500/40',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Noel-Ann-Roy',
    href: 'https://github.com/Noel-Ann-Roy',
    color: 'text-gray-300',
    bg: 'bg-white/10',
    border: 'border-white/10 hover:border-white/25',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'noel-ann-roy',
    href: 'https://www.linkedin.com/in/noel-ann-roy-9734b231b/',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20 hover:border-blue-500/40',
  },
  {
    icon: Code2,
    label: 'LeetCode',
    value: 'Noel_AR06',
    href: 'https://leetcode.com/u/Noel_AR06/',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20 hover:border-amber-500/40',
  },
  {
    icon: Layers,
    label: 'Devpost',
    value: 'noelannroy2006',
    href: 'https://devpost.com/noelannroy2006',
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/20 hover:border-teal-500/40',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="relative py-24 px-6 pb-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-pink-400 mb-3 block">06 // contact</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Connect
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-pink-500 to-purple-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-lg mx-auto leading-relaxed">
            I'm actively looking for <span className="text-white font-medium">AI/ML internship opportunities</span>.
            Whether you have a project, a role, or just want to talk AI — my inbox is open.
          </p>
        </motion.div>

        {/* Big email CTA */}
        <motion.a
          href="mailto:noelannroy2006@gmail.com"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="block glass rounded-2xl border border-purple-500/20 p-8 text-center mb-8
            hover:border-purple-500/40 hover:shadow-[0_0_60px_rgba(139,92,246,0.15)] transition-all duration-300 group"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-purple-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <Mail size={28} className="text-purple-400" />
          </div>
          <p className="text-gray-500 text-sm mb-1">Reach me at</p>
          <p className="text-white font-display font-semibold text-xl group-hover:text-gradient transition-all">
            noelannroy2006@gmail.com
          </p>
          <p className="text-gray-600 text-sm mt-2">Click to open your mail client →</p>
        </motion.a>

        {/* Contact cards grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
              whileHover={{ y: -3 }}
              className={`glass rounded-xl border p-4 flex items-center gap-4 transition-all duration-200 ${c.border}`}
            >
              <div className={`w-10 h-10 rounded-lg ${c.bg} flex items-center justify-center flex-shrink-0`}>
                <c.icon size={18} className={c.color} />
              </div>
              <div className="min-w-0">
                <p className="text-gray-500 text-xs mb-0.5">{c.label}</p>
                <p className={`text-sm font-medium truncate ${c.color}`}>{c.value}</p>
              </div>
              <ExternalLink size={12} className="text-gray-700 ml-auto flex-shrink-0" />
            </motion.a>
          ))}
        </div>

        {/* Resume button — replace href with actual file once you have it */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          {/*
           * ─── HOW TO ADD RESUME ─────────────────────────────────────────────
           * 1. Place your resume PDF at /public/resume.pdf
           * 2. Change href below from "#" to "/resume.pdf"
           * ──────────────────────────────────────────────────────────────────
           */}
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-blue-500/20 opacity-50 cursor-not-allowed"
            title="Resume coming soon"
            onClick={(e) => e.preventDefault()}
          >
            📄 Download Resume
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Coming Soon</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

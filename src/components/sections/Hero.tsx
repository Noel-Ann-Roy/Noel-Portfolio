import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowDown, Code2 } from 'lucide-react';

const TYPING_STRINGS = [
  'AI/ML Engineer',
  'NLP Researcher',
  'Cloud AI Developer',
  'Cybersecurity Enthusiast',
  'Full-Stack Builder',
];

function useTypingEffect(strings: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [strIdx, setStrIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[strIdx];
    const delay = deleting ? speed / 2 : charIdx === current.length ? pause : speed;

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setStrIdx((s) => (s + 1) % strings.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, strIdx, strings, speed, pause]);

  return display;
}

export default function Hero() {
  const typedText = useTypingEffect(TYPING_STRINGS);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-green-500/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-gray-400 font-mono">
            Open to internship opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-4 leading-tight"
        >
          <span className="text-white">Noel Ann</span>{' '}
          <span className="text-gradient">Roy</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-12 flex items-center justify-center mb-4"
        >
          <span className="font-mono text-xl sm:text-2xl text-blue-400">
            {typedText}
            <span className="animate-pulse text-purple-400">|</span>
          </span>
        </motion.div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          B.Tech CSE (AI &amp; ML) student at{' '}
          <span className="text-white font-medium">VIT Chennai</span> — building
          intelligent systems at the intersection of AI, NLP, and cybersecurity.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-blue-500/20"
          >
            <Mail size={18} />
            Get in Touch
          </a>

          {/* Resume — replace href with your actual resume link */}
          <a
            href="#"
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-white font-medium hover:border-blue-500/40 hover:scale-105 transition-all duration-200"
          >
            <Download size={18} />
            Resume
          </a>

          <a
            href="https://github.com/Noel-Ann-Roy"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-gray-300 hover:text-white hover:border-purple-500/40 hover:scale-105 transition-all duration-200"
          >
            <Github size={18} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/noel-ann-roy-9734b231b/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-gray-300 hover:text-white hover:border-cyan-500/40 hover:scale-105 transition-all duration-200"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
        </motion.div>

        {/* Quick stat pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
        >
          {[
            { icon: '🏆', label: '3 Microsoft Trophies' },
            { icon: '🎖️', label: '24 Certifications' },
            { icon: '💻', label: '6+ AI Projects' },
            { icon: '☁️', label: 'Azure & GCP Certified' },
          ].map((stat) => (
            <span
              key={stat.label}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs text-gray-400"
            >
              <span>{stat.icon}</span>
              {stat.label}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Profile avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 mb-8 order-first"
      >
        {/* Replace src with your actual photo path: /profile.jpg */}
        <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-600 to-cyan-500 p-[2px] mx-auto mb-8 animate-glow-pulse">
          <div className="w-full h-full rounded-2xl bg-gray-900 flex items-center justify-center">
            <Code2 size={40} className="text-gradient" />
            {/* Swap the line above with:
                <img src="/profile.jpg" alt="Noel Ann Roy" className="w-full h-full rounded-2xl object-cover" />
                once you add your photo to /public/profile.jpg */}
          </div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
      >
        <span className="text-xs font-mono">scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Shield, Cloud, Sparkles } from 'lucide-react';

const highlights = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Passionate about building intelligent systems using deep learning, NLP, and computer vision.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    desc: 'Merging AI with security to build next-gen threat detection and adaptive defence systems.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: Cloud,
    title: 'Cloud AI',
    desc: 'Hands-on with Azure AI Services and Google Cloud — deploying AI at scale in the cloud.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    icon: Sparkles,
    title: 'Generative AI',
    desc: 'Exploring LLMs, prompt engineering, and building creative tools powered by generative AI.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'border-pink-500/20',
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-blue-400 mb-3 block">01 // about</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Who I Am
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I'm <span className="text-white font-semibold">Noel Ann Roy</span>, a B.Tech CSE
              (Artificial Intelligence & Machine Learning) student at{' '}
              <span className="text-blue-400 font-semibold">VIT Chennai</span>, expected to
              graduate in 2028.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I'm driven by a simple goal: <em className="text-white">make AI useful</em>. Whether
              that's analyzing financial transcripts, detecting cyber threats, or building adaptive
              security systems — I love tackling real-world problems with intelligent solutions.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              I'm currently seeking <span className="text-purple-400 font-semibold">AI/ML internships</span>{' '}
              where I can contribute, learn, and build things that matter.
            </p>

            {/* Links row */}
            <div className="flex flex-wrap gap-3">
              {[
                { label: 'GitHub', href: 'https://github.com/Noel-Ann-Roy', color: 'border-gray-500/40 hover:border-gray-400' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noel-ann-roy-9734b231b/', color: 'border-blue-500/40 hover:border-blue-400' },
                { label: 'LeetCode', href: 'https://leetcode.com/u/Noel_AR06/', color: 'border-amber-500/40 hover:border-amber-400' },
                { label: 'Devpost', href: 'https://devpost.com/noelannroy2006', color: 'border-teal-500/40 hover:border-teal-400' },
                { label: 'MS Learn', href: 'https://learn.microsoft.com/en-us/users/noelannroy-5913/', color: 'border-cyan-500/40 hover:border-cyan-400' },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2 rounded-lg glass border text-sm text-gray-300 hover:text-white transition-all duration-200 ${l.color}`}
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          </motion.div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className={`p-5 rounded-xl glass glass-hover border ${item.border}`}
              >
                <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center mb-3`}>
                  <item.icon size={20} className={item.color} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

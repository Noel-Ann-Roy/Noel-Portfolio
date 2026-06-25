
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ImageIcon, Star } from 'lucide-react';
import { projects } from '../../data/projects';

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState<string | null>(null);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  function FeaturedImage({ project }: { project: typeof projects[0] }) {
    const [hasError, setHasError] = useState(false);

    if (!hasError) {
      return (
        <img
          src={`/screenshots/${project.id}.png`}
          alt={project.title}
          className="w-full h-48 object-cover object-top"
          onError={() => setHasError(true)}
        />
      );
    }

    // Fallback placeholder when no screenshot yet
    return (
      <div className={`h-48 bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center`}>
        <span className="text-5xl mb-2">{project.icon}</span>
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          <ImageIcon size={11} />
          <span>Add /public/screenshots/{project.id}.png</span>
        </div>
      </div>
    );
  }

  function SmallImage({ project }: { project: typeof projects[0] }) {
    const [hasError, setHasError] = useState(false);

    if (!hasError) {
      return (
        <img
          src={`/screenshots/${project.id}.png`}
          alt={project.title}
          className="w-full h-full object-cover rounded-lg"
          onError={() => setHasError(true)}
        />
      );
    }

    return (
      <>
        <span className="text-3xl">{project.icon}</span>
        <span className="text-gray-600 text-[9px] flex items-center gap-0.5 mt-1">
          <ImageIcon size={8} /> {project.id}.png
        </span>
      </>
    );
  }

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-cyan-400 mb-3 block">03 // projects</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            What I've Built
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4" />
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            AI-powered projects spanning cybersecurity, fintech, generative AI, and game intelligence.
          </p>
        </motion.div>

        {/* ── Featured Projects (large cards) ── */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              onHoverStart={() => setHovered(project.id)}
              onHoverEnd={() => setHovered(null)}
              className="relative group glass rounded-2xl border border-white/5 overflow-hidden hover:border-blue-500/30 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:-translate-y-1"
            >
              {/* Featured badge */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-1 px-2 py-1 rounded-full bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-xs text-white">
                <Star size={10} fill="white" />
                Featured
              </div>

              {/* Screenshot — auto-falls back to placeholder if file missing */}
              <div className="relative overflow-hidden">
                <FeaturedImage project={project} />
                <AnimatePresence>
                  {hovered === project.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-mono text-blue-400 mb-1 block">{project.category}</span>
                <h3 className="font-display font-bold text-xl text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.longDescription}</p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-1 rounded-md bg-white/5 text-gray-400 text-xs border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/20 transition-all"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-sm text-white hover:opacity-90 transition-all"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Other Projects (smaller cards) ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rest.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="glass glass-hover rounded-xl border border-white/5 p-5 hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]"
            >
              {/* Screenshot — auto-falls back to placeholder if file missing */}
              <div className={`h-24 rounded-lg bg-gradient-to-br ${project.gradient} flex flex-col items-center justify-center mb-4 overflow-hidden`}>
                <SmallImage project={project} />
              </div>

              <span className="text-xs font-mono text-purple-400 mb-1 block">{project.category}</span>
              <h3 className="font-display font-semibold text-white text-sm mb-2">{project.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-3">{project.description}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className="px-1.5 py-0.5 rounded bg-white/5 text-gray-500 text-[10px]">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <Github size={12} />
                View on GitHub
                <ExternalLink size={10} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* All repos link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/Noel-Ann-Roy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-gray-400 hover:text-white hover:border-blue-500/30 transition-all duration-200 text-sm"
          >
            <Github size={16} />
            See all repositories on GitHub
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
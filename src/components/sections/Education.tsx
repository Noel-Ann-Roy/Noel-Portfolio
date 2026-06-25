import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-green-400 mb-3 block">05 // education</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Academic Background
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-green-500 to-emerald-500 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass rounded-2xl border border-white/5 p-8 hover:border-green-500/20 transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,197,94,0.08)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/20 flex items-center justify-center flex-shrink-0">
              <GraduationCap size={28} className="text-green-400" />
            </div>

            <div className="flex-1">
              {/* Degree */}
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="font-display font-bold text-2xl text-white">
                  B.Tech — CSE (AI &amp; ML)
                </h3>
                <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-mono">
                  In Progress
                </span>
              </div>

              {/* Institution */}
              <p className="text-blue-400 font-semibold text-lg mb-4">
                Vellore Institute of Technology (VIT), Chennai
              </p>

              {/* Meta row */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                  <Calendar size={14} />
                  <span>Expected Graduation: <span className="text-gray-300">2028</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                  <MapPin size={14} />
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
              </div>

              {/* Focus areas */}
              <div className="border-t border-white/5 pt-5">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={14} className="text-gray-500" />
                  <span className="text-gray-500 text-sm">Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Machine Learning',
                    'Deep Learning',
                    'Natural Language Processing',
                    'Computer Vision',
                    'Cloud Computing',
                    'Cybersecurity',
                    'Data Structures & Algorithms',
                    'Software Engineering',
                  ].map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-gray-400 text-xs hover:border-green-500/20 hover:text-green-300 transition-colors"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

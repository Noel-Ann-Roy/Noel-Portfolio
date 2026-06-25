
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Trophy, Award, BadgeCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { achievements, achievementStats, type Achievement } from '../../data/achievements';

type Tab = 'all' | 'microsoft' | 'google' | 'trophies';

const INITIAL_SHOW = 8;

const tabs: { id: Tab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'microsoft', label: 'Microsoft' },
  { id: 'google', label: 'Google' },
  { id: 'trophies', label: 'Trophies' },
];

function AchievementCard({ item, index }: { item: Achievement; index: number }) {
  const isTrophy = item.type === 'Trophy';
  const isGoogle = item.issuer === 'Google';

  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative glass rounded-xl border border-white/5 p-5 flex flex-col gap-3
        hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.12)] transition-all duration-300 cursor-pointer"
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
            ${isTrophy
              ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20'
              : isGoogle
              ? 'bg-gradient-to-br from-blue-500/20 to-green-500/20 border border-green-500/20'
              : 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-cyan-500/20'
            }`}
        >
          {isTrophy ? (
            <Trophy size={22} className="text-amber-400" />
          ) : isGoogle ? (
            <Award size={22} className="text-green-400" />
          ) : (
            <BadgeCheck size={22} className="text-cyan-400" />
          )}
        </div>
        <ExternalLink size={14} className="text-gray-600 group-hover:text-blue-400 transition-colors mt-1" />
      </div>

      {/* Type pill + verified */}
      <div className="flex items-center gap-2">
        <span
          className={`text-[10px] font-mono px-2 py-0.5 rounded-full
            ${isTrophy
              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              : 'bg-white/5 text-gray-500 border border-white/10'
            }`}
        >
          {item.type}
        </span>
        <span className="flex items-center gap-1 text-[10px] text-emerald-400">
          <BadgeCheck size={10} />
          Verified
        </span>
      </div>

      {/* Title */}
      <p className="text-white text-sm font-medium leading-snug group-hover:text-blue-200 transition-colors">
        {item.title}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
        <span className="text-xs text-gray-500 flex items-center gap-1.5">
          <span
            className={`w-4 h-4 rounded-sm flex items-center justify-center text-[9px] font-bold
              ${isGoogle ? 'bg-blue-500/20 text-blue-300' : 'bg-cyan-500/20 text-cyan-300'}`}
          >
            {isGoogle ? 'G' : 'M'}
          </span>
          {item.issuer}
        </span>
        <span className="text-[11px] text-gray-600 font-mono">{item.date}</span>
      </div>
    </motion.a>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [expanded, setExpanded] = useState(false);

  const filtered = achievements.filter((a) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'trophies') return a.type === 'Trophy';
    return a.category === activeTab;
  });

  // Reset expand state when tab changes
  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setExpanded(false);
  };

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_SHOW);
  const hasMore = filtered.length > INITIAL_SHOW;

  const tabCounts: Record<Tab, number> = {
    all: achievementStats.total,
    microsoft: achievementStats.microsoft,
    google: achievementStats.google,
    trophies: achievementStats.trophies,
  };

  const stats = [
    { label: 'Total', value: achievementStats.total, color: 'text-white', shadow: 'shadow-blue-500/10' },
    { label: 'Microsoft', value: achievementStats.microsoft, color: 'text-cyan-400', shadow: 'shadow-cyan-500/10' },
    { label: 'Google', value: achievementStats.google, color: 'text-green-400', shadow: 'shadow-green-500/10' },
    { label: 'Trophies', value: achievementStats.trophies, color: 'text-amber-400', shadow: 'shadow-amber-500/10' },
  ];

  return (
    <section id="achievements" className="relative py-24 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-sm text-amber-400 mb-3 block">04 // achievements</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications & Badges
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-4" />
          <p className="text-gray-500 text-sm">Verified credentials from Microsoft and Google Cloud</p>
        </motion.div>

        {/* Stat counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className={`glass rounded-xl p-5 text-center border border-white/5 shadow-lg ${s.shadow}`}
            >
              <div className={`font-display text-4xl font-bold mb-1 ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-xs">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tab filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                  : 'glass text-gray-400 hover:text-white border border-white/5 hover:border-white/15'
              }`}
            >
              {tab.label}
              <span className="ml-2 text-xs opacity-60">{tabCounts[tab.id]}</span>
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <motion.div layout className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <AchievementCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Show more / Show less button */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center mt-8 gap-2"
          >
            {/* Fade hint when collapsed */}
            {!expanded && (
              <div className="w-full h-12 bg-gradient-to-t from-[#030712] to-transparent -mt-16 mb-4 pointer-events-none" />
            )}

            <button
              onClick={() => setExpanded((e) => !e)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10
                text-gray-400 hover:text-white hover:border-blue-500/30 transition-all duration-200 text-sm group"
            >
              {expanded ? (
                <>
                  <ChevronUp size={16} className="group-hover:text-blue-400 transition-colors" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown size={16} className="group-hover:text-blue-400 transition-colors animate-bounce" />
                  Show {filtered.length - INITIAL_SHOW} more
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* MS Learn link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-8"
        >
          <a
            href="https://learn.microsoft.com/en-us/users/noelannroy-5913/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10
              text-gray-400 hover:text-white hover:border-cyan-500/30 transition-all duration-200 text-sm"
          >
            View full Microsoft Learn profile
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

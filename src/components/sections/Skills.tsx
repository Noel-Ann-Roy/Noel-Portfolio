// import { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { skillCategories } from '../../data/skills';

// export default function Skills() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: '-80px' });

//   return (
//     <section id="skills" className="relative py-24 px-6">
//       {/* bg accent */}
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

//       <div className="max-w-6xl mx-auto" ref={ref}>
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <span className="font-mono text-sm text-purple-400 mb-3 block">02 // skills</span>
//           <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
//             Tech Stack
//           </h2>
//           <div className="w-16 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 mx-auto" />
//         </motion.div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {skillCategories.map((cat, catIdx) => (
//             <motion.div
//               key={cat.category}
//               initial={{ opacity: 0, y: 30 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.6, delay: catIdx * 0.1 }}
//               className="glass glass-hover rounded-2xl p-6 border border-white/5"
//             >
//               {/* Header */}
//               <div className="flex items-center gap-3 mb-5">
//                 <span className="text-2xl">{cat.icon}</span>
//                 <span className={`font-display font-semibold text-transparent bg-gradient-to-r ${cat.color} bg-clip-text`}>
//                   {cat.category}
//                 </span>
//               </div>

//               {/* Skill bars */}
//               <div className="flex flex-col gap-3">
//                 {cat.skills.map((skill, skillIdx) => (
//                   <div key={skill.name}>
//                     <div className="flex justify-between items-center mb-1">
//                       <span className="text-gray-300 text-sm">{skill.name}</span>
//                       <span className="text-gray-600 text-xs font-mono">{skill.level}%</span>
//                     </div>
//                     <div className="h-1 rounded-full bg-white/5 overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
//                         transition={{
//                           duration: 1,
//                           delay: catIdx * 0.1 + skillIdx * 0.05 + 0.3,
//                           ease: 'easeOut',
//                         }}
//                         className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from '../../data/skills';

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-purple-400 mb-3 block">02 // skills</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Tech Stack
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-4" />
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Technologies and tools I work with to build intelligent systems.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className={`glass rounded-2xl border p-6 transition-all duration-300 ${cat.borderColor}`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xl">{cat.icon}</span>
                <h3 className={`font-display font-semibold text-base bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}>
                  {cat.category}
                </h3>
                <div className={`flex-1 h-px bg-gradient-to-r ${cat.color} opacity-10`} />
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: catIdx * 0.08 + skillIdx * 0.04 }}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/8 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 cursor-default group"
                  >
                    {/* Icon — emoji or text badge */}
                    <span className="text-base leading-none select-none">
                      {skill.icon.length <= 2 && !/\p{Emoji}/u.test(skill.icon) ? (
                        <span className={`text-xs font-bold font-mono bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}>
                          {skill.icon}
                        </span>
                      ) : (
                        skill.icon
                      )}
                    </span>
                    <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

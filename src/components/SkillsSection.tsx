import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Python & Libraries',
  'ML & Data Science',
  'Generative AI',
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-indigo-300">Python &amp; Data Science Stack</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Skills &amp; Capabilities
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-slate-800/80 bg-[#0B1020] self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.25,
                delay: Math.min(index * 0.02, 0.14),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl border border-slate-800/80 bg-[#0B1020] hover:border-indigo-500/50 hover:bg-[#0E152B] transition-colors duration-150 p-4 flex flex-col justify-between"
            >
              <h3 className="font-display text-base font-semibold text-white group-hover:text-indigo-200 transition-colors">
                {skill.name}
              </h3>
              <div className="mt-2.5 pt-2.5 border-t border-slate-800/70 flex items-center justify-between gap-2 text-xs text-slate-400">
                <span className="truncate">{skill.focus}</span>
                <span aria-hidden="true" className="text-slate-600 shrink-0">
                  ·
                </span>
                <span className="text-slate-300 shrink-0">{skill.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

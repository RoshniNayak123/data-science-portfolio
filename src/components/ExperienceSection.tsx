import { Briefcase, Calendar } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-300">Work History</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Experience
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Industry internship applying Python development, data libraries, debugging,
              and Git collaboration workflows.
            </p>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-800/80 bg-[#0B1020] hover:border-indigo-500/40 transition-colors duration-200 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 text-indigo-300">
                    <Briefcase className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {PROFILE.experience.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-indigo-300">
                      {PROFILE.experience.company}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-mono tabular-nums text-slate-300 shrink-0 sm:pt-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{PROFILE.experience.period}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <ul className="space-y-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {PROFILE.experience.highlights.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-indigo-300 tabular-nums mt-1.5">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { BookOpen, Eye, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface AboutSectionProps {
  onPreviewResume: () => void;
}

export function AboutSection({ onPreviewResume }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 sm:py-20 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-300">Background</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              About Me
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-xl">
              {PROFILE.intro}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onPreviewResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-100 rounded-xl border border-slate-700/80 bg-[#0B1020] hover:border-indigo-400/60 hover:bg-[#10172D] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Eye className="w-3.5 h-3.5 text-indigo-300" aria-hidden="true" />
                <span>Preview Updated Resume</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-slate-800/80 bg-[#0B1020] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 text-indigo-300">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span>Education</span>
                    <span className="font-mono tabular-nums text-indigo-300">
                      {PROFILE.education.period} · CGPA {PROFILE.education.cgpa}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-slate-300">
                    {PROFILE.education.institution}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    {PROFILE.education.secondary.level}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {PROFILE.education.secondary.school}
                  </p>
                  <p className="mt-0.5 text-xs font-mono tabular-nums text-slate-400">
                    {PROFILE.education.secondary.year} · {PROFILE.education.secondary.score}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-300" aria-hidden="true" />
                    <span>Training</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    {PROFILE.training.program}
                  </p>
                  <p className="mt-0.5 text-xs font-mono tabular-nums text-slate-400">
                    {PROFILE.training.period}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

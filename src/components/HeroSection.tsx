import { ArrowRight, Download, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { HERO_VISUAL, PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const summaryItems = [
    { label: 'Degree', value: 'B.Tech in Computer Science & Engineering' },
    { label: 'Institution', value: 'CDGI, Indore · Class of 2026' },
    { label: 'Experience', value: 'Python Dev Intern · InfoTact Solutions' },
    { label: 'Core Focus', value: 'Data Science · ML · Generative AI' },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-gradient-to-tr from-violet-600/15 via-indigo-600/10 to-blue-500/15 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-indigo-300 tracking-wide mb-4">
              {PROFILE.title}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              <span className="bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 transition-all duration-150 shadow-md shadow-indigo-950/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050811]"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-100 rounded-xl border border-slate-700/80 bg-[#0B1020] hover:border-indigo-400/60 hover:bg-[#10172D] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050811]"
              >
                <Download className="w-4 h-4 text-indigo-300" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 rounded-xl border border-slate-800 hover:border-slate-600 hover:text-white hover:bg-slate-900/50 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050811]"
              >
                <Mail className="w-4 h-4 text-blue-300" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-72 sm:h-88 lg:h-full min-h-[20rem] w-full rounded-2xl overflow-hidden border border-slate-800/80 bg-[#0A0F1E]">
              {!imageError ? (
                <img
                  src={HERO_VISUAL.src}
                  alt={HERO_VISUAL.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0D1328] via-[#090D1C] to-[#131836] flex items-center justify-center p-8">
                  <div className="text-center">
                    <p className="font-display text-lg font-semibold text-slate-200">
                      Data Science &amp; Generative AI
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Machine Learning · Analytics · LLMs
                    </p>
                  </div>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/70 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-slate-800/80 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80 bg-[#080D1B]/60 rounded-xl">
          {summaryItems.map((item) => (
            <div key={item.label} className="px-5 py-4">
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-100 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

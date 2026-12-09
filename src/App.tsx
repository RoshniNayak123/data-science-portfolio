import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { downloadResumePdf } from './utils/resumeGenerator';

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [resumeToast, setResumeToast] = useState(false);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (!element) continue;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      observer.observe(element);
      observers.push(observer);
    }

    return () => {
      for (const observer of observers) {
        observer.disconnect();
      }
    };
  }, []);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 flex flex-col">
      <Navbar
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
      />

      <main className="flex-1">
        <HeroSection onDownloadResume={handleDownloadResume} />
        <AboutSection onPreviewResume={() => setResumePreviewOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        onDownload={handleDownloadResume}
      />

      {resumeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-indigo-500/40 bg-[#0D1326] px-4 py-3 text-sm font-medium text-slate-100 shadow-xl"
        >
          <CheckCircle2 className="w-4 h-4 text-indigo-300 shrink-0" aria-hidden="true" />
          <span>Resume downloaded (Roshni_Nayak_Resume.pdf)</span>
        </div>
      )}
    </div>
  );
}

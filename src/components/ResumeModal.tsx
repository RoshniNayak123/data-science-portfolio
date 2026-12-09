import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROFILE, RESUME_ASSET } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ open, onClose, onDownload }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[85vh] flex flex-col rounded-2xl border border-slate-700/80 bg-[#0B1020] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3
              id="resume-modal-title"
              className="font-display text-base sm:text-lg font-semibold text-white truncate"
            >
              {PROFILE.name} — Resume
            </h3>
            <p className="text-xs text-slate-400 truncate">
              {RESUME_ASSET.downloadFilename}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={RESUME_ASSET.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 rounded-lg border border-slate-700/80 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Open Tab</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-lg border border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-500 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#050811]">
          <iframe
            src={RESUME_ASSET.url}
            title="Roshni Nayak Resume Preview"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

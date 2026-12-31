import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROFILE, PROJECTS, RESUME_DETAILS, TOOLS_I_USE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="resume-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-gutter-md sm:p-gutter-lg overflow-y-auto bg-primary/40"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0"
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-3xl bg-surface border border-outline rounded-md my-auto">
        {/* Modal Header */}
        <header className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="resume-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {PROFILE.name}
            </h2>
            <p className="font-title text-title-md text-on-surface-variant">
              {PROFILE.role}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="shrink-0 inline-flex items-center justify-center rounded border border-outline bg-surface text-on-surface p-2 transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[40px] min-w-[40px]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Modal Body */}
        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          {/* Contact Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm bg-surface-container border border-outline rounded p-gutter-md">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-on-surface-variant">
                Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-label text-label-md text-on-surface hover:opacity-75 break-all transition-opacity duration-state-change"
              >
                {PROFILE.email}
              </a>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-on-surface-variant">
                Contact
              </span>
              <a
                href={`tel:${PROFILE.phone}`}
                className="font-label text-label-md text-on-surface hover:opacity-75 tabular-nums transition-opacity duration-state-change"
              >
                {PROFILE.phone}
              </a>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-on-surface-variant">
                Availability
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Experience & Education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <section className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface border-b border-outline pb-gutter-xs">
                Experience
              </h3>
              <p className="font-label text-label-md text-on-surface pt-gutter-xs">
                {RESUME_DETAILS.experienceTitle}
              </p>
              <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {RESUME_DETAILS.experiencePeriod}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {RESUME_DETAILS.experienceDescription}
              </p>
            </section>

            <section className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface border-b border-outline pb-gutter-xs">
                Education
              </h3>
              <p className="font-label text-label-md text-on-surface pt-gutter-xs">
                {RESUME_DETAILS.educationTitle}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {RESUME_DETAILS.educationSchool}
              </p>
            </section>
          </div>

          {/* Core Support & Tools */}
          <section className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface border-b border-outline pb-gutter-xs">
              Core Support &amp; Tools
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {RESUME_DETAILS.coreSupportDescription}
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              {TOOLS_I_USE.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center rounded-sm bg-surface-container border border-outline px-2.5 py-0.5 font-label text-label-sm text-on-surface"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>

          {/* Simulated Projects Summary */}
          <section className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface border-b border-outline pb-gutter-xs">
              Simulated Practice Projects
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              {PROJECTS.map((project) => (
                <li
                  key={project.id}
                  className="flex items-center justify-between gap-gutter-sm font-body text-body-md text-on-surface-variant"
                >
                  <span>{project.shortTitle}</span>
                  <span className="shrink-0 inline-flex items-center rounded-sm bg-surface-container border border-outline px-2 py-0.5 font-label text-label-sm text-on-surface">
                    {project.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Modal Footer */}
        <footer className="flex flex-wrap items-center justify-end gap-gutter-md p-gutter-lg border-t border-outline bg-surface-container rounded-b-md">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded bg-surface text-on-surface border border-outline px-5 py-2.5 font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Close
          </button>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded bg-primary text-on-primary px-5 py-2.5 font-label text-label-md whitespace-nowrap shrink-0 transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Open in Google Drive</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
}

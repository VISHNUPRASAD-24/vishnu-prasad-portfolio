import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenCaseStudy: (route: string) => void;
  onPlaceholderAction: (message: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onOpenCaseStudy,
  onPlaceholderAction,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    projectName: string,
    type: 'GitHub' | 'Live Demo'
  ) => {
    event.preventDefault();
    onPlaceholderAction(
      `${projectName} ${type} link placeholder — ready to connect your URL.`
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111110]/70 backdrop-blur-xs p-4 md:p-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#F7F6F3] border border-[#E2DFD9] rounded-2xl overflow-hidden my-auto"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-4 border-b border-[#E2DFD9] bg-[#FDFCFA]">
              <div className="flex items-center gap-2.5 text-xs text-[#6C6B66]">
                <span className="font-mono tabular-nums">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.subtitle}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#111110] hover:bg-[#EFECE6] transition-colors duration-150 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-[#EFECE6]">
                <EditorialImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.name}
                  containerClassName="aspect-[4/3] md:h-full w-full"
                />
              </div>

              <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-serif font-normal text-3xl tracking-[-0.02em] text-[#111110]"
                  >
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#3D3D3A]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-[1.7] text-[#3D3D3A]">
                    {project.extendedOverview}
                  </p>

                  {project.highlight && (
                    <p className="mt-3 text-xs leading-[1.65] text-[#5C5B56] italic">
                      {project.highlight}
                    </p>
                  )}

                  <div className="mt-6 pt-5 border-t border-[#E2DFD9]">
                    <p className="text-xs font-medium text-[#6C6B66]">
                      Technology &amp; Capabilities
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#111110]">
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E2DFD9] space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      const route = project.route;
                      onClose();
                      onOpenCaseStudy(route);
                    }}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    View Case Study →
                  </button>

                  {(project.githubUrl ||
                    project.liveDemoUrl ||
                    project.liveDemoPlaceholder) && (
                    <div className="flex flex-wrap items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>View on GitHub</span>
                        </a>
                      )}

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : project.liveDemoPlaceholder ? (
                        <a
                          href={project.liveDemoPlaceholder}
                          onClick={(e) => handleLinkClick(e, project.name, 'Live Demo')}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

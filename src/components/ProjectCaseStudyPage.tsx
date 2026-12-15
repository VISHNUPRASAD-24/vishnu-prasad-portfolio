import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Image as ImageIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CaseStudyScreenshotSlot,
  PROJECTS,
  ProjectItem,
} from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectCaseStudyPageProps {
  project: ProjectItem;
  onNavigate: (path: string) => void;
  onBackToProjects: () => void;
  onPlaceholderAction: (message: string) => void;
}

function CaseStudyVisualFrame({
  slot,
  fallbackTitle,
  liveDemoUrl,
}: {
  slot: CaseStudyScreenshotSlot;
  fallbackTitle: string;
  liveDemoUrl?: string;
}) {
  return (
    <figure className="w-full max-w-[440px] mx-auto lg:mx-0">
      <div className="rounded-xl overflow-hidden border border-[#E2DFD9] bg-[#FDFCFA]">
        {slot.image && !slot.isPlaceholder ? (
          <EditorialImage
            src={slot.image}
            alt={slot.imageAlt || slot.title}
            fallbackTitle={fallbackTitle}
            containerClassName="aspect-[4/3] w-full"
            className="transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div className="aspect-[4/3] w-full bg-[#EFECE6]/70 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-10 h-10 rounded-md border border-[#D4D0C8] bg-[#FDFCFA] flex items-center justify-center text-[#6C6B66]">
              <ImageIcon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-4 font-serif text-base text-[#111110]">
              {slot.title}
            </p>
            {liveDemoUrl ? (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111110] bg-[#FDFCFA] border border-[#D4D0C8] rounded-md hover:border-[#111110] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Open Live Application</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-1.5 text-xs leading-relaxed text-[#6C6B66] max-w-[30ch]">
                Screenshot placeholder reserved for captured application screens
              </p>
            )}
          </div>
        )}
      </div>

      <figcaption className="mt-3 flex items-start justify-between gap-4 text-xs text-[#6C6B66] leading-relaxed">
        <span>{slot.caption}</span>
        <span className="font-mono tabular-nums shrink-0 text-[#8B8880]">
          {slot.figure}
        </span>
      </figcaption>
    </figure>
  );
}

export function ProjectCaseStudyPage({
  project,
  onNavigate,
  onBackToProjects,
  onPlaceholderAction,
}: ProjectCaseStudyPageProps) {
  const { caseStudy } = project;
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const hasSolution = Boolean(caseStudy.solution);

  const sectionIndex = {
    overview: '01',
    problemOrConcept: '02',
    solution: '03',
    features: hasSolution ? '04' : '03',
    technology: hasSolution ? '05' : '04',
    learning: hasSolution ? '06' : '05',
  };

  const handleLiveDemoPlaceholder = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();
    onPlaceholderAction(
      `${project.name} Live Demo link placeholder — ready to connect your URL.`
    );
  };

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="pb-20 md:pb-28"
    >
      {/* Top Breadcrumb + Hero Header with Compact Cover Image */}
      <section className="pt-8 md:pt-12 pb-14 md:pb-20 border-b border-[#E2DFD9]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10">
          {/* Back to All Projects */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex items-center gap-2 text-xs md:text-sm font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Back to All Projects</span>
            </button>

            <div className="flex items-center gap-2 text-xs text-[#6C6B66]">
              <span className="font-mono tabular-nums">
                Case Study {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{caseStudy.category}</span>
            </div>
          </div>

          {/* Header Split: Title & Intro + Small Project Cover Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#6C6B66]">
                {caseStudy.category}
              </p>

              <h1 className="mt-3 font-serif font-normal text-3xl sm:text-4xl md:text-[2.85rem] leading-[1.12] tracking-[-0.02em] text-[#111110]">
                {caseStudy.pageTitle}
              </h1>

              <p className="mt-5 text-base md:text-[17px] leading-[1.7] text-[#3D3D3A] max-w-[54ch]">
                {caseStudy.shortIntro}
              </p>

              {/* View on GitHub & Live Demo Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      project.githubUrl
                        ? 'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0'
                        : 'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0'
                    }
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : project.liveDemoPlaceholder ? (
                  <a
                    href={project.liveDemoPlaceholder}
                    onClick={handleLiveDemoPlaceholder}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Small Project Cover Image */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-[380px] rounded-xl overflow-hidden border border-[#E2DFD9] bg-[#FDFCFA]">
                <EditorialImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.name}
                  containerClassName="aspect-[4/3] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Case Study Narrative */}
      <div className="max-w-[1140px] mx-auto px-6 md:px-10">
        {/* Alternating Layout 1: Text Left, Small Visual Right (Overview) */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 md:py-22 border-b border-[#E2DFD9] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              {sectionIndex.overview}. Project Overview
            </p>
            <h2 className="mt-3 font-serif font-normal text-2xl md:text-3xl leading-[1.2] tracking-[-0.015em] text-[#111110]">
              Context &amp; Direction
            </h2>
            <p className="mt-5 text-[15px] md:text-base leading-[1.78] text-[#3D3D3A] max-w-[60ch]">
              {caseStudy.overview}
            </p>
            {project.highlight && (
              <p className="mt-4 pt-4 border-t border-[#E2DFD9] text-sm md:text-[15px] leading-[1.72] text-[#5C5B56] italic max-w-[58ch]">
                {project.highlight}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <CaseStudyVisualFrame
              slot={caseStudy.visualSlots.primary}
              fallbackTitle={project.name}
            />
          </div>
        </motion.section>

        {/* Alternating Layout 2: Small Visual Left, Text Right (Problem/Concept & Solution) */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 md:py-22 border-b border-[#E2DFD9] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          <div className="lg:col-span-5 order-2 lg:order-1">
            <CaseStudyVisualFrame
              slot={caseStudy.visualSlots.secondary}
              fallbackTitle={project.name}
              liveDemoUrl={project.liveDemoUrl}
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-10">
            <div>
              <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
                {sectionIndex.problemOrConcept}. {caseStudy.problemOrConceptHeading}
              </p>
              <h2 className="mt-3 font-serif font-normal text-2xl md:text-3xl leading-[1.2] tracking-[-0.015em] text-[#111110]">
                {caseStudy.problemOrConceptHeading === 'Problem'
                  ? 'Identifying the friction'
                  : 'Core game concept'}
              </h2>
              <p className="mt-4 text-[15px] md:text-base leading-[1.78] text-[#3D3D3A] max-w-[60ch]">
                {caseStudy.problemOrConcept}
              </p>
            </div>

            {caseStudy.solution && (
              <div className="pt-8 border-t border-[#E2DFD9]">
                <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
                  {sectionIndex.solution}. Solution
                </p>
                <h2 className="mt-3 font-serif font-normal text-2xl md:text-3xl leading-[1.2] tracking-[-0.015em] text-[#111110]">
                  How the product addresses it
                </h2>
                <p className="mt-4 text-[15px] md:text-base leading-[1.78] text-[#3D3D3A] max-w-[60ch]">
                  {caseStudy.solution}
                </p>
              </div>
            )}
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 md:py-22 border-b border-[#E2DFD9]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
                {sectionIndex.features}. {caseStudy.featuresHeading}
              </p>
              <h2 className="mt-3 font-serif font-normal text-2xl md:text-3xl leading-[1.2] tracking-[-0.015em] text-[#111110]">
                What was built
              </h2>
            </div>
            {caseStudy.featuresIntro && (
              <div className="lg:col-span-7 flex items-end">
                <p className="text-sm md:text-[15px] leading-[1.7] text-[#6C6B66] max-w-[56ch]">
                  {caseStudy.featuresIntro}
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-6 border-t border-[#E2DFD9]">
            {caseStudy.features.map((feature, idx) => (
              <div key={feature.title} className="pt-2">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#8B8880]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {feature.isPlaceholder && (
                    <span className="text-[11px] font-medium text-[#6C6B66]">
                      Placeholder
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-serif font-normal text-lg md:text-xl leading-snug text-[#111110]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.68] text-[#3D3D3A]">
                  {feature.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Technology Section */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 md:py-20 border-b border-[#E2DFD9] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              {sectionIndex.technology}. Technology
            </p>
            <h2 className="mt-3 font-serif font-normal text-2xl md:text-3xl leading-[1.2] tracking-[-0.015em] text-[#111110]">
              Verified Stack
            </h2>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              {caseStudy.verifiedTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-3.5 py-2 text-xs md:text-[13px] font-medium text-[#111110] bg-[#FDFCFA] border border-[#E2DFD9] rounded-md whitespace-nowrap"
                >
                  {tech}
                </span>
              ))}
            </div>

            {caseStudy.technologyNote && (
              <p className="mt-4 text-xs leading-relaxed text-[#6C6B66] max-w-[56ch]">
                {caseStudy.technologyNote}
              </p>
            )}
          </div>
        </motion.section>

        {/* My Learning Section */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 md:py-22 border-b border-[#E2DFD9] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              {sectionIndex.learning}. {caseStudy.learningHeading}
            </p>
            <h2 className="mt-3 font-serif font-normal text-2xl md:text-3xl leading-[1.2] tracking-[-0.015em] text-[#111110]">
              Reflections &amp; Takeaways
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15px] md:text-base leading-[1.78] text-[#3D3D3A] max-w-[62ch]">
            {caseStudy.learningParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.section>

        {/* Previous / Next Project & Back to All Projects Navigation */}
        <nav
          aria-label="Case study pagination"
          className="pt-14 md:pt-16"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-10 border-b border-[#E2DFD9]">
            <button
              type="button"
              onClick={() => onNavigate(prevProject.route)}
              className="group text-left p-6 rounded-xl border border-[#E2DFD9] bg-[#FDFCFA] hover:border-[#111110] transition-colors duration-150 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6B66] group-hover:text-[#111110] transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <p className="mt-2.5 font-serif text-xl md:text-2xl text-[#111110]">
                {prevProject.name}
              </p>
              <p className="mt-1 text-xs text-[#6C6B66] truncate">
                {prevProject.caseStudy.category}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(nextProject.route)}
              className="group text-left sm:text-right p-6 rounded-xl border border-[#E2DFD9] bg-[#FDFCFA] hover:border-[#111110] transition-colors duration-150 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6B66] group-hover:text-[#111110] transition-colors">
                <span>Next Project</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <p className="mt-2.5 font-serif text-xl md:text-2xl text-[#111110]">
                {nextProject.name}
              </p>
              <p className="mt-1 text-xs text-[#6C6B66] truncate">
                {nextProject.caseStudy.category}
              </p>
            </button>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToProjects}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Back to All Projects</span>
            </button>

            <div className="flex flex-wrap items-center gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    project.githubUrl
                      ? 'inline-flex items-center gap-1.5 text-sm font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0'
                      : 'inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0'
                  }
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : project.liveDemoPlaceholder ? (
                <a
                  href={project.liveDemoPlaceholder}
                  onClick={handleLiveDemoPlaceholder}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </nav>
      </div>
    </motion.article>
  );
}

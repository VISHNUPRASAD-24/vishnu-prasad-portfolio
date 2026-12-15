import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenCaseStudy: (route: string) => void;
  onPlaceholderAction: (message: string) => void;
}

export function ProjectsSection({
  onSelectProject,
  onOpenCaseStudy,
  onPlaceholderAction,
}: ProjectsSectionProps) {
  const [featuredProject, ...secondaryProjects] = PROJECTS;

  const handleLiveDemoPlaceholderClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    projectName: string
  ) => {
    event.preventDefault();
    onPlaceholderAction(
      `${projectName} Live Demo link placeholder — ready to connect your URL.`
    );
  };

  const handleCaseStudyClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: string
  ) => {
    event.preventDefault();
    onOpenCaseStudy(route);
  };

  return (
    <section id="projects" className="py-24 md:py-32 border-b border-[#E2DFD9]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 md:pb-16 border-b border-[#E2DFD9]">
          <div>
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              02. Selected Work
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl md:text-[2.5rem] leading-[1.12] tracking-[-0.02em] text-[#111110]">
              Projects
            </h2>
          </div>
          <p className="text-sm md:text-[15px] leading-[1.65] text-[#6C6B66] max-w-[46ch]">
            A focused collection of digital products and interactive experiences — spanning AI academic assistance, personal memory spaces, cloud learning, and playful game design.
          </p>
        </div>

        {/* Featured Project Spread: DAVIZ */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 md:mt-16 bg-[#FDFCFA] border border-[#E2DFD9] hover:border-[#CFCAC0] transition-colors duration-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-7 relative group">
              <button
                type="button"
                onClick={() => onSelectProject(featuredProject)}
                aria-label={`Open full visual preview for ${featuredProject.name}`}
                className="block w-full h-full text-left cursor-pointer focus-visible:outline-offset-[-3px]"
              >
                <EditorialImage
                  src={featuredProject.image}
                  alt={featuredProject.imageAlt}
                  fallbackTitle={featuredProject.name}
                  containerClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#111110]/85 text-[#F7F6F3] rounded-md opacity-90 group-hover:opacity-100 transition-opacity duration-150">
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Preview</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs text-[#6C6B66]">
                  <span className="font-mono tabular-nums">
                    {featuredProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Featured Project</span>
                </div>

                <h3 className="mt-4 font-serif font-normal text-3xl md:text-4xl tracking-[-0.02em] text-[#111110]">
                  <a
                    href={featuredProject.route}
                    onClick={(e) => handleCaseStudyClick(e, featuredProject.route)}
                    className="hover:opacity-75 transition-opacity duration-150"
                  >
                    {featuredProject.name}
                  </a>
                </h3>

                <p className="mt-2 text-sm font-medium text-[#3D3D3A]">
                  {featuredProject.subtitle}
                </p>

                <p className="mt-5 text-[15px] leading-[1.7] text-[#3D3D3A]">
                  {featuredProject.description}
                </p>

                <div className="mt-7 pt-6 border-t border-[#E2DFD9]">
                  <p className="text-xs font-medium text-[#6C6B66]">
                    Technology Stack
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#111110]">
                    {featuredProject.stack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {idx < featuredProject.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#B8B5AD]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2DFD9] space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={featuredProject.route}
                    onClick={(e) => handleCaseStudyClick(e, featuredProject.route)}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    View Case Study →
                  </a>

                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] bg-[#F7F6F3] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>

                {featuredProject.liveDemoUrl ? (
                  <div>
                    <a
                      href={featuredProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111110] hover:opacity-70 transition-opacity duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                ) : featuredProject.liveDemoPlaceholder ? (
                  <div>
                    <a
                      href={featuredProject.liveDemoPlaceholder}
                      onClick={(e) =>
                        handleLiveDemoPlaceholderClick(e, featuredProject.name)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6B66] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects Grid: LATER, TELOS & Penguin Adventure */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {secondaryProjects.map((project, index) => {
            const isTrailingFullWidth =
              secondaryProjects.length % 2 === 1 &&
              index === secondaryProjects.length - 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  isTrailingFullWidth
                    ? 'md:col-span-2 bg-[#FDFCFA] border border-[#E2DFD9] hover:border-[#CFCAC0] transition-colors duration-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch'
                    : 'bg-[#FDFCFA] border border-[#E2DFD9] hover:border-[#CFCAC0] transition-colors duration-200 rounded-2xl overflow-hidden flex flex-col justify-between'
                }
              >
                <div
                  className={
                    isTrailingFullWidth ? 'lg:col-span-5 relative group' : ''
                  }
                >
                  <div className={isTrailingFullWidth ? 'h-full' : 'relative group'}>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Open full visual preview for ${project.name}`}
                      className={`block w-full text-left cursor-pointer focus-visible:outline-offset-[-3px] ${
                        isTrailingFullWidth ? 'h-full' : ''
                      }`}
                    >
                      <EditorialImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.name}
                        containerClassName={
                          isTrailingFullWidth
                            ? 'aspect-[4/3] lg:aspect-auto lg:h-full w-full'
                            : 'aspect-[4/3] w-full'
                        }
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#111110]/85 text-[#F7F6F3] rounded-md opacity-90 group-hover:opacity-100 transition-opacity duration-150">
                        <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Preview</span>
                      </span>
                    </button>
                  </div>
                </div>

                <div
                  className={
                    isTrailingFullWidth
                      ? 'lg:col-span-7 p-7 md:p-9 flex flex-col justify-between'
                      : 'flex-1 flex flex-col justify-between'
                  }
                >
                  <div className={isTrailingFullWidth ? '' : 'p-7 md:p-8'}>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6C6B66]">
                      <span className="font-mono tabular-nums">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="mt-3 font-serif font-normal text-2xl md:text-[1.85rem] tracking-[-0.02em] text-[#111110]">
                      <a
                        href={project.route}
                        onClick={(e) => handleCaseStudyClick(e, project.route)}
                        className="hover:opacity-75 transition-opacity duration-150"
                      >
                        {project.name}
                      </a>
                    </h3>

                    <p className="mt-3.5 text-[15px] leading-[1.68] text-[#3D3D3A]">
                      {project.description}
                    </p>

                    {project.highlight && (
                      <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#5C5B56] italic">
                        {project.highlight}
                      </p>
                    )}

                    {project.keyHighlights && project.keyHighlights.length > 0 && (
                      <div className="mt-5 pt-5 border-t border-[#E2DFD9]">
                        <p className="text-xs font-medium text-[#6C6B66]">
                          Key Highlights
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-[1.55] text-[#3D3D3A]">
                          {project.keyHighlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="text-[#9E9B92] select-none"
                              >
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-5 pt-5 border-t border-[#E2DFD9]">
                      <p className="text-xs font-medium text-[#6C6B66]">
                        Technology &amp; Capabilities
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#111110]">
                        {project.stack.map((tech, idx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span>{tech}</span>
                            {idx < project.stack.length - 1 && (
                              <span aria-hidden="true" className="text-[#B8B5AD]">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className={
                      isTrailingFullWidth
                        ? 'mt-7 pt-5 border-t border-[#E2DFD9] space-y-4'
                        : 'px-7 md:px-8 pb-7 md:pb-8'
                    }
                  >
                    <div
                      className={
                        isTrailingFullWidth
                          ? 'space-y-4'
                          : 'pt-5 border-t border-[#E2DFD9] space-y-4'
                      }
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={project.route}
                          onClick={(e) => handleCaseStudyClick(e, project.route)}
                          className="inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
                        >
                          View Case Study →
                        </a>

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] bg-[#F7F6F3] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] bg-[#F7F6F3] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                          >
                            <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                            <span>View on GitHub</span>
                          </a>
                        )}
                      </div>

                      {!project.liveDemoUrl && project.liveDemoPlaceholder && (
                        <div>
                          <a
                            href={project.liveDemoPlaceholder}
                            onClick={(e) =>
                              handleLiveDemoPlaceholderClick(e, project.name)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6B66] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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

  const handleLiveDemoClick = (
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
          <p className="text-sm md:text-[15px] leading-[1.65] text-[#6C6B66] max-w-[44ch]">
            A focused collection of digital products and interactive experiences — spanning AI academic assistance, cloud learning, and playful game design.
          </p>
        </div>

        {/* Featured Project Spread: DAVIZ */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 md:mt-16 bg-[#FDFCFA] border border-[#E2DFD9] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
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

                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] bg-[#F7F6F3] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>
                </div>

                <div>
                  <a
                    href={featuredProject.liveDemoPlaceholder}
                    onClick={(e) =>
                      handleLiveDemoClick(e, featuredProject.name)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6B66] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects Grid: Telos & Penguin Adventure */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {secondaryProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#FDFCFA] border border-[#E2DFD9] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative group">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open full visual preview for ${project.name}`}
                    className="block w-full text-left cursor-pointer focus-visible:outline-offset-[-3px]"
                  >
                    <EditorialImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.name}
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#111110]/85 text-[#F7F6F3] rounded-md opacity-90 group-hover:opacity-100 transition-opacity duration-150">
                      <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>Preview</span>
                    </span>
                  </button>
                </div>

                <div className="p-7 md:p-8">
                  <div className="flex items-center gap-2.5 text-xs text-[#6C6B66]">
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

                  <div className="mt-6 pt-5 border-t border-[#E2DFD9]">
                    <p className="text-xs font-medium text-[#6C6B66]">
                      Technology &amp; Focus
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
              </div>

              <div className="px-7 md:px-8 pb-7 md:pb-8">
                <div className="pt-5 border-t border-[#E2DFD9] space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.route}
                      onClick={(e) => handleCaseStudyClick(e, project.route)}
                      className="inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      View Case Study →
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-[#111110] border border-[#D4D0C8] bg-[#F7F6F3] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>View on GitHub</span>
                    </a>
                  </div>

                  <div>
                    <a
                      href={project.liveDemoPlaceholder}
                      onClick={(e) => handleLiveDemoClick(e, project.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6B66] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { PROFILE, SOCIAL_PROFILES } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Journey', href: '#journey', sectionId: 'journey' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

interface NavbarProps {
  currentPath: string;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ currentPath, onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isProjectRoute = currentPath.startsWith('/projects/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F6F3]/95 backdrop-blur-sm border-b border-[#E2DFD9]'
          : 'bg-[#F7F6F3] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-serif text-lg md:text-xl font-medium tracking-tight text-[#111110] hover:opacity-75 transition-opacity duration-150 whitespace-nowrap shrink-0"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D3D3A]"
        >
          {NAV_LINKS.map((link) => {
            const isActiveProjects =
              isProjectRoute && link.sectionId === 'projects';
            return (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleLinkClick(e, link.sectionId)}
                className={`relative py-1 hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-[#111110] after:origin-left after:transition-transform after:duration-200 ${
                  isActiveProjects
                    ? 'text-[#111110] after:scale-x-100'
                    : 'after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: GitHub icon + primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SOCIAL_PROFILES.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub Profile"
            className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-md text-[#3D3D3A] hover:text-[#111110] hover:bg-[#EFECE6] transition-colors duration-150 shrink-0"
          >
            <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href="/#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2C2C2A] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#111110] hover:bg-[#EFECE6] transition-colors duration-150"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F7F6F3] border-b border-[#E2DFD9] px-6 pb-6 pt-2"
        >
          <div className="flex flex-col divide-y divide-[#E2DFD9]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleLinkClick(e, link.sectionId)}
                className="py-3.5 text-base font-medium text-[#111110] hover:text-[#1D4ED8] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-5 flex items-center gap-3">
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2C2C2A] transition-colors duration-150"
            >
              Contact Me
            </a>
            <a
              href={SOCIAL_PROFILES.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center justify-center w-12 h-12 rounded-md border border-[#D4D0C8] text-[#111110] hover:border-[#111110] hover:bg-[#EFECE6] transition-colors duration-150 shrink-0"
            >
              <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

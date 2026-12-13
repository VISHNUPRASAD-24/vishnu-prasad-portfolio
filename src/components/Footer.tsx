import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onEmailPlaceholderClick?: () => void;
}

export function Footer({ onEmailPlaceholderClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2DFD9] bg-[#FDFCFA]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs text-[#6C6B66]">
          <span className="font-serif text-sm text-[#111110]">
            {PROFILE.name}
          </span>
          <span className="hidden sm:inline text-[#C8C4BC]" aria-hidden="true">
            ·
          </span>
          <span>AI &amp; Technology Product Builder</span>
          <span className="hidden sm:inline text-[#C8C4BC]" aria-hidden="true">
            ·
          </span>
          <span className="font-mono tabular-nums">© 2026</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <SocialLinks
            variant="footer"
            onEmailPlaceholderClick={onEmailPlaceholderClick}
          />

          <span className="hidden sm:inline text-[#E2DFD9]" aria-hidden="true">
            |
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

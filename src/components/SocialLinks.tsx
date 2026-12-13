import { Github, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_PROFILES } from '../data/portfolioData';

interface SocialLinksProps {
  variant?: 'hero' | 'contact' | 'footer';
  onEmailPlaceholderClick?: () => void;
}

export function SocialLinks({
  variant = 'hero',
  onEmailPlaceholderClick,
}: SocialLinksProps) {
  const handleEmailClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (onEmailPlaceholderClick) {
      onEmailPlaceholderClick();
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  if (variant === 'footer') {
    return (
      <div className="flex items-center gap-5" aria-label="Social links">
        <a
          href={SOCIAL_PROFILES.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Github className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>GitHub</span>
        </a>

        <a
          href={SOCIAL_PROFILES.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Linkedin className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>LinkedIn</span>
        </a>

        <a
          href="#contact"
          onClick={handleEmailClick}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3D3D3A] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Mail className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Email</span>
        </a>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className="flex flex-wrap items-center gap-3" aria-label="Social profiles">
        <a
          href={SOCIAL_PROFILES.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>GitHub Profile</span>
        </a>

        <a
          href={SOCIAL_PROFILES.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#111110] border border-[#D4D0C8] bg-[#FDFCFA] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Linkedin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>LinkedIn Profile</span>
        </a>

        <a
          href="#contact"
          onClick={handleEmailClick}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#3D3D3A] border border-[#E2DFD9] bg-[#F7F6F3] rounded-md hover:border-[#111110] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Email (Placeholder)</span>
        </a>
      </div>
    );
  }

  // Default: 'hero' variant — GitHub button + LinkedIn & Email icon buttons
  return (
    <div className="flex flex-wrap items-center gap-3" aria-label="Social links">
      <a
        href={SOCIAL_PROFILES.github.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#111110] border border-[#D4D0C8] bg-[#FDFCFA] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/60 transition-colors duration-150 whitespace-nowrap shrink-0"
      >
        <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        <span>GitHub</span>
      </a>

      <a
        href={SOCIAL_PROFILES.linkedin.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile"
        title="LinkedIn Profile"
        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#111110] border border-[#D4D0C8] bg-[#FDFCFA] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/60 transition-colors duration-150 whitespace-nowrap shrink-0"
      >
        <Linkedin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        <span>LinkedIn</span>
      </a>

      <a
        href="#contact"
        onClick={handleEmailClick}
        aria-label="Email (placeholder)"
        title="Email placeholder"
        className="inline-flex items-center justify-center w-9 h-9 text-[#3D3D3A] border border-[#E2DFD9] bg-[#FDFCFA] rounded-md hover:border-[#111110] hover:text-[#111110] transition-colors duration-150 shrink-0"
      >
        <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </a>
    </div>
  );
}

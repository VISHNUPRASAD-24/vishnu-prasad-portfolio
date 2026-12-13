import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { SocialLinks } from './SocialLinks';

const RIBBON_ITEMS = [
  'AI & Technology Product Builder',
  'Creative Thinker',
  'CSE (AI & ML)',
  'DAVIZ',
  'Telos',
  'Penguin Adventure',
];

interface HeroSectionProps {
  onEmailPlaceholderClick?: () => void;
}

export function HeroSection({ onEmailPlaceholderClick }: HeroSectionProps) {
  return (
    <section id="home" className="pt-8 md:pt-14 pb-0">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-16 md:pb-24">
          {/* Left Editorial Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4"
          >
            <div>
              {/* Quiet unboxed positioning line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-[13px] font-medium text-[#6C6B66]">
                {PROFILE.positioning.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {idx < PROFILE.positioning.length - 1 && (
                      <span aria-hidden="true" className="text-[#B8B5AD]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <p className="mt-8 md:mt-12 text-sm md:text-base font-medium text-[#3D3D3A]">
                {PROFILE.name}
              </p>

              <h1 className="mt-3 font-serif font-normal text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] tracking-[-0.025em] text-[#111110] max-w-2xl">
                {PROFILE.headline}
              </h1>

              <p className="mt-7 md:mt-8 text-base md:text-[17px] leading-[1.7] text-[#3D3D3A] max-w-[54ch]">
                {PROFILE.intro}
              </p>

              {/* Primary and Secondary CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#111110] border border-[#D4D0C8] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/60 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>

              {/* Clean Social Links (GitHub, LinkedIn, Email) */}
              <div className="mt-6">
                <SocialLinks
                  variant="hero"
                  onEmailPlaceholderClick={onEmailPlaceholderClick}
                />
              </div>
            </div>

            {/* Bottom editorial note anchoring left column */}
            <div className="mt-12 lg:mt-14 pt-6 border-t border-[#E2DFD9] flex flex-wrap items-center justify-between gap-4 text-xs text-[#6C6B66]">
              <span>B.E. Computer Science &amp; Engineering (AI &amp; ML)</span>
              <span>Selected Portfolio · 03 Featured Projects</span>
            </div>
          </motion.div>

          {/* Right Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px] lg:ml-auto">
              <div className="relative aspect-[4/4.4] max-h-[380px] sm:max-h-[440px] lg:max-h-[520px] w-full rounded-xl overflow-hidden border border-[#E2DFD9] bg-[#EFECE6]">
                <EditorialImage
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  fallbackTitle={PROFILE.name}
                  containerClassName="w-full h-full"
                  className="object-cover object-[50%_18%] transition-transform duration-700 ease-out hover:scale-[1.015]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#6C6B66]">
                <span>{PROFILE.name}</span>
                <span>CSE (AI &amp; ML)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="border-y border-[#E2DFD9] bg-[#FDFCFA] py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-editorial-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {RIBBON_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center text-xs md:text-[13px] tracking-wide text-[#6C6B66]"
                >
                  <span className="px-6">{item}</span>
                  <span className="text-[#C8C4BC]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

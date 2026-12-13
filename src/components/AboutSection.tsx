import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 border-b border-[#E2DFD9]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Section Label + Editorial Pull Statement + Compact Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              01. About
            </p>
            <h2 className="mt-4 font-serif font-normal text-3xl md:text-[2.35rem] leading-[1.18] tracking-[-0.02em] text-[#111110]">
              {PROFILE.about.leadStatement}
            </h2>

            <div className="mt-8 w-full max-w-[200px] sm:max-w-[220px]">
              <div className="aspect-[4/4.3] rounded-xl overflow-hidden border border-[#E2DFD9] bg-[#EFECE6]">
                <EditorialImage
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  fallbackTitle={PROFILE.name}
                  containerClassName="w-full h-full"
                  className="object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative + Structured Focus Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.75] text-[#3D3D3A] max-w-[64ch]">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-12 pt-8 border-t border-[#E2DFD9] grid grid-cols-1 sm:grid-cols-3 gap-8">
              {PROFILE.about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <dt className="text-xs font-medium text-[#6C6B66]">
                    {pillar.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-[1.6] text-[#111110] font-medium">
                    {pillar.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

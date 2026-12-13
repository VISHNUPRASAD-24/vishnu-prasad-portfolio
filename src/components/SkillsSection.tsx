import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 border-b border-[#E2DFD9]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 md:pb-16 border-b border-[#E2DFD9]">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              03. Capabilities
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl md:text-[2.5rem] leading-[1.12] tracking-[-0.02em] text-[#111110]">
              Skills &amp; Craft
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-sm md:text-[15px] leading-[1.7] text-[#3D3D3A] max-w-[58ch]">
              A multidisciplinary foundation combining technical curiosity in AI and software tools with structured product thinking and clear communication.
            </p>
          </div>
        </div>

        {/* Hairline-divided 2x2 Editorial Grid (no nested boxes, no pills) */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => {
            const isTopRow = index < 2;
            const isLeftCol = index % 2 === 0;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`py-10 md:py-12 ${
                  isTopRow ? 'border-b border-[#E2DFD9]' : ''
                } ${
                  isLeftCol
                    ? 'md:pr-12 md:border-r md:border-[#E2DFD9]'
                    : 'md:pl-12'
                } ${index === 2 ? 'border-b md:border-b-0 border-[#E2DFD9]' : ''}`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#6C6B66]">
                    {group.index}.
                  </span>
                  <h3 className="font-serif font-normal text-2xl tracking-[-0.015em] text-[#111110]">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3.5 text-sm leading-[1.7] text-[#6C6B66] max-w-[48ch]">
                  {group.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#111110]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-3 h-[1px] bg-[#9B9890] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

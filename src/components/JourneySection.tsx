import { motion } from 'motion/react';
import { JOURNEY_ITEMS } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section id="journey" className="py-24 md:py-32 border-b border-[#E2DFD9]">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 md:pb-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              04. Narrative
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl md:text-[2.5rem] leading-[1.12] tracking-[-0.02em] text-[#111110]">
              Journey
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-sm md:text-[15px] leading-[1.7] text-[#3D3D3A] max-w-[58ch]">
              How academic study, hands-on product building, creative experimentation, and continuous personal growth shape my approach to technology.
            </p>
          </div>
        </div>

        {/* Horizontal Editorial Index */}
        <div className="border-t border-[#E2DFD9] divide-y divide-[#E2DFD9]">
          {JOURNEY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.pillar}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-9 md:py-11 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start group"
            >
              <div className="lg:col-span-3 flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-[#6C6B66]">
                  {item.index}
                </span>
                <span className="text-sm font-semibold text-[#111110]">
                  {item.pillar}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-serif font-normal text-xl md:text-2xl leading-[1.28] tracking-[-0.015em] text-[#111110]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#6C6B66]">{item.context}</p>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[15px] leading-[1.7] text-[#3D3D3A] max-w-[52ch]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

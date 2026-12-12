import { MotionConfig, motion } from "motion/react";
import RunwayModels from "./RunwayModels";

export default function AboutSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="relative bg-[var(--cream-dark)] text-[var(--midnight)] py-20 sm:py-28 overflow-hidden border-t border-[var(--midnight)]/12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-paper-mottle opacity-[0.14] mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-grain opacity-[0.2] mix-blend-multiply"
        />

        <div className="relative z-10 max-w-[1120px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Brand Name Story & Craft */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <p className="font-hn text-xs font-bold uppercase tracking-[0.08em] text-[var(--navy-soft)]">
                About · The Name
              </p>

              <h2 className="mt-4 font-display text-4xl sm:text-6xl font-black uppercase tracking-[-0.03em] leading-[0.92] text-[var(--midnight)]">
                Desert stillness.
                <br />
                <span className="text-[var(--blood)]">Heavy seams.</span>
              </h2>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[var(--navy-soft)] max-w-xl">
                Sahara Stitch is built around two full sets and nothing extra.
                Cut in Tunisia from dense, high-GSM 100% cotton that holds its
                own weight from shoulder to cuff.
              </p>

              <div className="mt-10 pt-8 border-t border-[var(--midnight)]/15 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-[-0.02em] text-[var(--midnight)]">
                    Sahara
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--navy-soft)]">
                    Named for North African heat and wide open space — calm,
                    unhurried, and stripped of noise. Clothes designed for
                    presence rather than clutter.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-[-0.02em] text-[var(--midnight)]">
                    Stitch
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--navy-soft)]">
                    The work at every join. Drop-shoulder boxy crewnecks,
                    wide-leg drawstring pants, and raised white calligraphy laid
                    down in sérigraphie puff ink.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-5 border-t border-[var(--midnight)]/15 flex flex-wrap gap-x-8 gap-y-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--midnight)]">
                <span>100% Cotton</span>
                <span>High GSM</span>
                <span>Sérigraphie Puff</span>
                <span>Sizes S · M · L</span>
              </div>
            </motion.div>

            {/* Right: 2-Model Runway Stage */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-6 flex justify-center items-end"
            >
              <RunwayModels />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

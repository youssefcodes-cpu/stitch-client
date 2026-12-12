import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from "motion/react";

interface HeroProps {
  hoodieImage: string;
  onShopDrop: () => void;
  ready?: boolean;
}

const HEADLINE_CHARS = "SAHARA STITCH".split("");

const HERO_MODELS = [
  {
    src: "/assets/aistudio/sahara_hero_black_cutout.png",
    alt: "Model wearing the Sahara Stitch Black tracksuit set",
  },
  {
    src: "/assets/aistudio/sahara_hero_pink_cutout.png",
    alt: "Model wearing the Sahara Stitch Pastel Pink tracksuit set",
  },
];

export default function Hero({
  hoodieImage,
  onShopDrop,
  ready = true,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const heroRef = useRef<HTMLElement | null>(null);

  const models = useMemo(
    () =>
      HERO_MODELS.map((m, i) =>
        i === 0 && hoodieImage ? { ...m, src: hoodieImage } : m
      ),
    [hoodieImage]
  );

  // Preload both model cutouts so the 3s transition has zero flicker
  useEffect(() => {
    for (const model of models) {
      const img = new Image();
      img.src = model.src;
    }
  }, [models]);

  // Swap model every 3 seconds once the curtain has lifted
  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % models.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [models.length, ready]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const modelY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  const currentModel = models[activeIndex] ?? models[0];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        id="main"
        className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#ffffff_32%,var(--cream)_74%,var(--cream-dark)_100%)] pt-24 sm:pt-24 flex flex-col justify-between"
      >
        {/* Grainy Paper Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-[4] bg-paper-mottle opacity-[0.12] mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-[15] bg-grain opacity-[0.22] mix-blend-multiply"
        />

        {/* Monumental Unstretched Display Wordmark (Staggered Mask Reveal after load) */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="relative z-10 w-full px-3 sm:px-6 pt-2 sm:pt-3 pointer-events-none select-none overflow-hidden"
        >
          <h1
            aria-label="Sahara Stitch"
            className="font-display font-black uppercase text-[var(--midnight)] text-center leading-[0.88] tracking-[-0.02em] text-[11.2vw] sm:text-[11.4vw] whitespace-nowrap"
          >
            {HEADLINE_CHARS.map((char, idx) => (
              <span
                key={`${idx}-${char}`}
                className="inline-block overflow-hidden align-top"
              >
                <motion.span
                  initial={{ y: "108%" }}
                  animate={ready ? { y: "0%" } : { y: "108%" }}
                  transition={{
                    duration: 0.72,
                    delay: 0.12 + idx * 0.022,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        {/* Centered Grounded Alternating Model Cutouts */}
        <motion.div
          style={{ y: modelY }}
          initial={{ opacity: 0, y: 56, scale: 0.94 }}
          animate={
            ready
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 56, scale: 0.94 }
          }
          transition={{
            duration: 0.92,
            delay: 0.24,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-full z-20"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={currentModel.src}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 bottom-0 flex justify-center items-end"
            >
              {failedSrcs[currentModel.src] ? (
                <div className="mb-20 bg-[#ffffff] px-8 py-12 text-center">
                  <p className="font-display text-2xl font-black text-[var(--midnight)]">
                    SAHARA STITCH
                  </p>
                </div>
              ) : (
                <img
                  src={currentModel.src}
                  alt={currentModel.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSrcs((prev) => ({
                      ...prev,
                      [currentModel.src]: true,
                    }))
                  }
                  className="h-[78vh] sm:h-[82vh] lg:h-[86vh] max-h-[860px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_40px_rgba(11,12,16,0.16)]"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Minimal MONOLITH-style Bottom Corners */}
        <motion.div
          style={{ y: bottomY, opacity: bottomOpacity }}
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.64,
            delay: 0.42,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-30 mt-auto w-full px-6 sm:px-10 pb-7 sm:pb-9 flex items-end justify-between gap-6"
        >
          <div>
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.04em] leading-[1.45] text-[var(--midnight)]">
              SAHARA STITCH
              <br />
              100% COTTON · HIGH GSM
              <br />
              TRACKSUIT SETS
            </p>
            <button
              type="button"
              onClick={onShopDrop}
              className="mt-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--blood)] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              Products
            </button>
          </div>

          <button
            type="button"
            onClick={onShopDrop}
            className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--midnight)] hover:opacity-60 transition-opacity duration-200 whitespace-nowrap cursor-pointer"
          >
            Keep Scrolling
          </button>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

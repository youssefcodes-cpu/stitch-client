import { useRef } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { NavSection, Product } from "../types/store";

interface FooterProps {
  products?: Product[];
  onNavigate: (section: NavSection) => void;
  onSelectProduct?: (productId: string) => void;
}

interface MeltLetterConfig {
  char: string;
  stretch: number;
  dropPercent: string;
}

const LINE_ONE: MeltLetterConfig[] = [
  { char: "S", stretch: 1.0, dropPercent: "0%" },
  { char: "A", stretch: 1.48, dropPercent: "8%" },
  { char: "H", stretch: 1.06, dropPercent: "2%" },
  { char: "A", stretch: 1.78, dropPercent: "15%" },
  { char: "R", stretch: 1.24, dropPercent: "5%" },
  { char: "A", stretch: 1.56, dropPercent: "10%" },
];

const LINE_TWO: MeltLetterConfig[] = [
  { char: "S", stretch: 1.38, dropPercent: "8%" },
  { char: "T", stretch: 1.0, dropPercent: "0%" },
  { char: "I", stretch: 1.58, dropPercent: "12%" },
  { char: "T", stretch: 1.04, dropPercent: "2%" },
  { char: "C", stretch: 1.3, dropPercent: "6%" },
  { char: "H", stretch: 1.0, dropPercent: "0%" },
];

function MeltingLetter({
  config,
  progress,
  reducedMotion,
}: {
  config: MeltLetterConfig;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  const scaleY = useTransform(
    progress,
    [0.1, 0.9],
    [1, reducedMotion ? 1 : config.stretch]
  );
  const y = useTransform(
    progress,
    [0.1, 0.9],
    ["0%", reducedMotion ? "0%" : config.dropPercent]
  );

  return (
    <motion.span
      style={{
        scaleY,
        y,
        transformOrigin: "top center",
        display: "inline-block",
        willChange: "transform",
      }}
    >
      {config.char}
    </motion.span>
  );
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Heavy, slow viscous spring so letters melt lethargically on scroll
  const slowProgress = useSpring(scrollYProgress, {
    stiffness: 26,
    damping: 18,
    mass: 1.7,
  });

  return (
    <MotionConfig reducedMotion="user">
      <footer
        ref={footerRef}
        className="relative w-full min-h-screen bg-[var(--midnight)] text-[var(--cream)] flex flex-col justify-between overflow-x-hidden border-t border-[var(--navy-soft)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-grain opacity-[0.14]"
        />

        {/* Quiet Minimal Top Row */}
        <div className="relative z-10 w-full px-6 sm:px-10 pt-8 sm:pt-10 pb-6 border-b border-[var(--navy-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs uppercase tracking-[0.06em]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="mailto:studio@saharastitch.com"
              className="text-[#ffffff] hover:opacity-65 transition-opacity normal-case tracking-normal text-sm"
            >
              studio@saharastitch.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--cream-dark)] hover:text-[#ffffff] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--cream-dark)] hover:text-[#ffffff] transition-colors"
            >
              TikTok
            </a>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {(["main", "products", "about", "contact"] as NavSection[]).map(
              (section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(section);
                  }}
                  className="text-[var(--cream-dark)] hover:text-[#ffffff] transition-colors"
                >
                  {section === "contact" ? "Reviews" : section}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Exclusively Big Full-Width Logo with Slow Melting Letters + Color-Flip Intersection */}
        <div className="relative z-10 w-full px-2 sm:px-6 my-auto py-12 sm:py-16 flex flex-col items-center justify-center select-none">
          <div className="isolate font-display font-black uppercase text-[#ffffff] text-center leading-[0.84] tracking-[-0.04em] text-[18.5vw] sm:text-[17vw] w-full flex flex-col items-center">
            {/* Top line painted second in visual order with mix-blend-difference so overlapping melt strokes invert color */}
            <div className="relative z-20 mix-blend-difference order-1 mb-[0.04em]">
              {LINE_ONE.map((cfg, idx) => (
                <MeltingLetter
                  key={`l1-${idx}-${cfg.char}`}
                  config={cfg}
                  progress={slowProgress}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
            <div className="relative z-10 order-2">
              {LINE_TWO.map((cfg, idx) => (
                <MeltingLetter
                  key={`l2-${idx}-${cfg.char}`}
                  config={cfg}
                  progress={slowProgress}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="relative z-10 w-full px-6 sm:px-10 py-5 border-t border-[var(--navy-soft)] flex items-center justify-between text-[11px] uppercase tracking-[0.06em] text-[var(--cream-dark)]">
          <p>© 2026 SAHARA STITCH · TUNIS</p>
          <button
            type="button"
            onClick={() => onNavigate("main")}
            className="text-[#ffffff] hover:opacity-65 transition-opacity cursor-pointer"
          >
            Top ↑
          </button>
        </div>
      </footer>
    </MotionConfig>
  );
}

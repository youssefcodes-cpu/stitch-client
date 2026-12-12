import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";

interface RunwayLook {
  id: string;
  src: string;
  alt: string;
}

const RUNWAY_LOOKS: RunwayLook[] = [
  {
    id: "sahara-black",
    src: "/assets/aistudio/sahara_hero_black_cutout.png",
    alt: "Model wearing the Sahara Stitch Black tracksuit set",
  },
  {
    id: "sahara-pink",
    src: "/assets/aistudio/sahara_hero_pink_cutout.png",
    alt: "Model wearing the Sahara Stitch Pastel Pink tracksuit set",
  },
];

const AUTOPLAY_MS = 5000;
const BALANCED_SPRING = {
  type: "spring" as const,
  stiffness: 95,
  damping: 19,
  mass: 1,
};

export default function RunwayModels() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);
  const [paused, setPaused] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const elapsedRef = useRef(0);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Preload both cutouts so runway swaps never flicker
  useEffect(() => {
    for (const look of RUNWAY_LOOKS) {
      const img = new Image();
      img.src = look.src;
    }
  }, []);

  const triggerSwap = (nextIndex?: number) => {
    elapsedRef.current = 0;
    if (barRef.current) {
      barRef.current.style.transform = "scaleX(0)";
    }
    setIsSwapping(true);
    setActiveIndex((prev) =>
      typeof nextIndex === "number"
        ? nextIndex
        : (prev + 1) % RUNWAY_LOOKS.length
    );
    window.setTimeout(() => setIsSwapping(false), 380);
  };

  // Synchronized 5s autoplay loop + progress bar update
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      if (!paused) {
        elapsedRef.current += Math.min(dt, 100);
        const progress = Math.min(1, elapsedRef.current / AUTOPLAY_MS);
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${progress})`;
        }
        if (elapsedRef.current >= AUTOPLAY_MS) {
          triggerSwap();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [paused]);

  const handlePointerDown = (x: number, y: number) => {
    pointerStart.current = { x, y };
  };

  const handlePointerUp = (x: number, y: number) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = Math.abs(x - start.x);
    const dy = Math.abs(y - start.y);
    const isTap = dx <= 10 && dy <= 10;
    const isHorizontalSwipe = dx > 28 && dx > dy;
    if (isTap || isHorizontalSwipe) {
      triggerSwap();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="region"
        aria-label="Sahara Stitch Runway Models"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => handlePointerDown(e.clientX, e.clientY)}
        onPointerUp={(e) => handlePointerUp(e.clientX, e.clientY)}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        className="w-full flex flex-col items-center select-none cursor-pointer touch-pan-y"
      >
        <div
          className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] flex items-end justify-center"
          style={{ perspective: "1200px" }}
        >
          {RUNWAY_LOOKS.map((look, idx) => {
            const placeInLine =
              (idx - activeIndex + RUNWAY_LOOKS.length) % RUNWAY_LOOKS.length;
            const isFront = placeInLine === 0;

            // Desktop: 3D ring arc; Mobile: classic diagonal depth line
            const animateState = isMobile
              ? isFront
                ? {
                    x: -24,
                    y: 6,
                    scale: 1,
                    rotateY: 0,
                    opacity: 1,
                    filter: isSwapping ? "blur(0.6px)" : "blur(0px)",
                  }
                : {
                    x: 68,
                    y: -38,
                    scale: 0.74,
                    rotateY: 0,
                    opacity: 0.78,
                    filter: isSwapping ? "blur(4.5px)" : "blur(3px)",
                  }
              : isFront
                ? {
                    x: -36,
                    y: 8,
                    scale: 1,
                    rotateY: 4,
                    opacity: 1,
                    filter: "blur(0px)",
                  }
                : {
                    x: 108,
                    y: -28,
                    scale: 0.77,
                    rotateY: -14,
                    opacity: 0.76,
                    filter: "blur(3.6px)",
                  };

            return (
              <motion.div
                key={look.id}
                animate={animateState}
                transition={{
                  ...BALANCED_SPRING,
                  delay: placeInLine * 0.04,
                  opacity: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                }}
                style={{
                  zIndex: isFront ? 20 : 10,
                  transformStyle: "preserve-3d",
                  willChange: "transform, filter, opacity",
                }}
                className="absolute inset-x-0 bottom-0 flex justify-center items-end pointer-events-none"
              >
                <img
                  src={look.src}
                  alt={look.alt}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="h-[410px] sm:h-[490px] lg:h-[560px] w-auto object-contain object-bottom drop-shadow-[0_24px_38px_rgba(11,12,16,0.16)]"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Autoplay Countdown Line */}
        <div
          aria-hidden="true"
          className="mt-5 w-44 sm:w-56 h-[2px] bg-[var(--midnight)]/15 overflow-hidden"
        >
          <div
            ref={barRef}
            className="w-full h-full bg-[var(--blood)] origin-left will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </MotionConfig>
  );
}

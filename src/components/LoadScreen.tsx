import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";

interface LoadScreenProps {
  visible: boolean;
  onComplete: () => void;
}

const COUNT_DURATION_MS = 820;
const HOLD_AT_FULL_MS = 140;

export default function LoadScreen({ visible, onComplete }: LoadScreenProps) {
  const prefersReduced = useReducedMotion();
  const [percent, setPercent] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      onCompleteRef.current();
      return;
    }

    let rafId = 0;
    let holdTimer: number | null = null;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_DURATION_MS);
      // Smooth cubic-out progression from 0 to 100
      const eased = 1 - Math.pow(1 - t, 3);
      const nextPercent = Math.min(100, Math.round(eased * 100));
      setPercent(nextPercent);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPercent(100);
        holdTimer = window.setTimeout(() => {
          onCompleteRef.current();
        }, HOLD_AT_FULL_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
    };
  }, [visible, prefersReduced]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && !prefersReduced && (
          <motion.div
            key="intro-curtain"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--midnight)] pointer-events-none select-none overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-grain opacity-[0.14]" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <p className="font-display text-5xl sm:text-7xl font-black uppercase tracking-[-0.04em] leading-none text-[#ffffff]">
                SS
              </p>
              <p className="mt-3 font-hn text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[var(--cream-dark)] tabular-nums">
                {percent}%
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { NavSection } from "../types/store";

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  bagCount: number;
  onOpenBag: () => void;
  ready?: boolean;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "main", label: "Main" },
  { id: "products", label: "Products" },
  { id: "about", label: "About" },
  { id: "contact", label: "Reviews" },
];

const SOCIAL_ITEMS: { label: string; href: string }[] = [
  { label: "Instagram", href: "https://www.instagram.com/_sahara_stitch/" },
  { label: "TikTok", href: "https://tiktok.com" },
];

export default function Header({
  activeSection,
  onNavigate,
  bagCount,
  onOpenBag,
  ready = true,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8 text-[var(--midnight)]"
      >
        {/* Left: Brand */}
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("main");
          }}
          className="font-hn text-sm sm:text-base tracking-wide font-bold uppercase whitespace-nowrap shrink-0 transition-opacity duration-300 hover:opacity-60"
        >
          SAHARA STITCH
        </a>

        {/* Middle-Right Cluster: Year · Nav · Social */}
        <div className="hidden sm:flex items-start gap-14 lg:gap-20">
          <span className="text-xs font-medium tabular-nums">2026</span>

          <nav
            aria-label="Primary navigation"
            className="flex flex-col gap-0.5 text-xs uppercase tracking-[0.04em]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`whitespace-nowrap transition-opacity duration-300 hover:opacity-60 ${
                    isActive ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div
            aria-label="Social links"
            className="flex flex-col gap-0.5 text-xs uppercase tracking-[0.04em]"
          >
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium whitespace-nowrap transition-opacity duration-300 hover:opacity-60"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Far Right: Bag Action */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap transition-opacity duration-300 hover:opacity-60 tabular-nums cursor-pointer"
          >
            <span>Bag ({bagCount})</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="relative z-50 flex sm:hidden items-center gap-3">
          <button
            type="button"
            onClick={onOpenBag}
            className="text-xs font-bold uppercase tracking-wider tabular-nums transition-opacity duration-300 hover:opacity-60 cursor-pointer"
          >
            Bag ({bagCount})
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center w-11 h-11 text-[var(--midnight)] border border-[var(--cream-dark)] bg-[#ffffff]/70 cursor-pointer overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center justify-center"
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Animated Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setMobileMenuOpen(false)}
                className="sm:hidden fixed inset-0 bg-[var(--midnight)]/40 z-30"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="sm:hidden fixed inset-x-0 top-[76px] bg-[var(--cream)] border-y border-[var(--cream-dark)] px-6 py-6 z-40 shadow-[0_18px_36px_rgba(11,12,16,0.12)]"
              >
                <div className="grid grid-cols-2 gap-6">
                  <nav
                    aria-label="Mobile navigation"
                    className="flex flex-col gap-1.5 text-xs uppercase tracking-[0.06em]"
                  >
                    {NAV_ITEMS.map((item, idx) => {
                      const isActive = activeSection === item.id;
                      return (
                        <motion.a
                          key={item.id}
                          href={`#${item.id}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: 0.04 * idx,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id);
                          }}
                          className={`py-1.5 transition-opacity duration-300 hover:opacity-60 ${
                            isActive
                              ? "font-bold text-[var(--blood)]"
                              : "font-medium text-[var(--midnight)]"
                          }`}
                        >
                          {item.label}
                        </motion.a>
                      );
                    })}
                  </nav>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col gap-1.5 text-xs uppercase tracking-[0.06em]"
                  >
                    <span className="py-1.5 font-medium tabular-nums">
                      2026
                    </span>
                    {SOCIAL_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1.5 font-medium transition-opacity duration-300 hover:opacity-60"
                      >
                        {item.label}
                      </a>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  );
}

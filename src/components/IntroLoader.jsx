import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logoWhite from "../assets/icons/logo-full-white.png";
import { useUI } from "../context/UIContext";
import { useLanguage } from "../i18n/LanguageContext";
import { EASE_INDUSTRIAL } from "../animations/motionVariants";
import "./IntroLoader.css";

export const INTRO_STORAGE_KEY = "metalco_intro_seen";

const PARTICLES = [
  { id: 0, left: "18%", top: "26%", size: 3, delay: "0.1s", dur: "2.8s" },
  { id: 1, left: "29%", top: "68%", size: 2.5, delay: "0.4s", dur: "3.2s" },
  { id: 2, left: "44%", top: "22%", size: 2, delay: "0.25s", dur: "2.6s" },
  { id: 3, left: "61%", top: "74%", size: 3, delay: "0.5s", dur: "3.0s" },
  { id: 4, left: "76%", top: "31%", size: 2.5, delay: "0.15s", dur: "2.9s" },
  { id: 5, left: "83%", top: "62%", size: 2, delay: "0.35s", dur: "3.1s" },
  { id: 6, left: "36%", top: "42%", size: 2.5, delay: "0.6s", dur: "2.7s" },
  { id: 7, left: "67%", top: "46%", size: 3, delay: "0.2s", dur: "2.9s" },
];

function hasSeenIntroThisSession() {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export default function IntroLoader() {
  const { prefersReducedMotion } = useUI();
  const { t } = useLanguage();
  const [active, setActive] = useState(() => !hasSeenIntroThisSession());
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!active) return undefined;

    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }

    const exitStartMs = prefersReducedMotion ? 220 : 4450;
    const hardUnmountMs = prefersReducedMotion ? 600 : 5000;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, exitStartMs);

    const doneTimer = window.setTimeout(() => {
      setActive(false);
    }, hardUnmountMs);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setExiting(true);
        window.setTimeout(() => setActive(false), 260);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, prefersReducedMotion]);

  if (!active) return null;

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="metalco-intro"
          className="intro-loader"
          role="status"
          aria-live="polite"
          aria-label={t.common.welcomeIntro}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, pointerEvents: "none" }
              : { opacity: 0, scale: 1.015, pointerEvents: "none" }
          }
          transition={{
            duration: prefersReducedMotion ? 0.25 : 0.55,
            ease: EASE_INDUSTRIAL,
          }}
        >
          <div className="intro-loader__grid" aria-hidden="true" />
          <div className="intro-loader__glow" aria-hidden="true" />

          {!prefersReducedMotion && (
            <div className="intro-loader__particles" aria-hidden="true">
              {PARTICLES.map((p) => (
                <span
                  key={p.id}
                  className="intro-loader__particle"
                  style={{
                    left: p.left,
                    top: p.top,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    animationDelay: p.delay,
                    animationDuration: p.dur,
                  }}
                />
              ))}
            </div>
          )}

          <div className="intro-loader__stage">
            {/* Phase 0-1s: Official logo fades in & scales gently + Phase 1-2s metallic sweep */}
            <motion.div
              className="intro-loader__logo-box"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.9 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.85,
                ease: EASE_INDUSTRIAL,
              }}
            >
              <img
                src={logoWhite}
                alt="Metalco Extrusions Global LLP"
                className="intro-loader__logo"
                width="260"
                height="82"
              />
              {!prefersReducedMotion && (
                <span className="intro-loader__sweep" aria-hidden="true" />
              )}
            </motion.div>

            {/* Phase 1-2s: Industrial divider & welcome text */}
            <motion.div
              className="intro-loader__text-wrap"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.95,
                ease: EASE_INDUSTRIAL,
              }}
            >
              <span className="intro-loader__line" aria-hidden="true" />
              <p className="intro-loader__welcome">{t.common.welcomeIntro}</p>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

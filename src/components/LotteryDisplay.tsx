import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useRaffleStore } from "../store/useRaffleStore";

const randomDigit = () => String(Math.floor(Math.random() * 10));

const SpinningDigit = ({ speed }: { speed: number }) => {
  const [digit, setDigit] = useState(randomDigit);

  useEffect(() => {
    const interval = window.setInterval(() => setDigit(randomDigit()), Math.max(35, 70 / speed));
    return () => window.clearInterval(interval);
  }, [speed]);

  return (
    <motion.span
      key={digit}
      initial={{ y: -18, opacity: 0, filter: "blur(6px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      exit={{ y: 18, opacity: 0 }}
      transition={{ duration: 0.08 }}
      className="block"
    >
      {digit}
    </motion.span>
  );
};

export const LotteryDisplay = () => {
  const revealedDigits = useRaffleStore((state) => state.revealedDigits);
  const activeDigitIndex = useRaffleStore((state) => state.activeDigitIndex);
  const settings = useRaffleStore((state) => state.settings);
  const status = useRaffleStore((state) => state.status);

  const digits = useMemo(() => revealedDigits.map((digit) => digit || "_"), [revealedDigits]);

  return (
    <section className="flex flex-col items-center gap-6">
      <div className="grid w-full max-w-6xl grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4 xl:gap-6">
        {digits.map((digit, index) => {
          const isActive = activeDigitIndex === index;
          const isLocked = revealedDigits[index] !== "";

          return (
            <motion.div
              key={index}
              layout
              animate={{
                scale: isActive ? 1.04 : 1,
                borderColor: isActive || isLocked ? "rgba(248,207,85,0.75)" : "rgba(255,255,255,0.12)",
              }}
              className={`relative flex aspect-square min-h-24 items-center justify-center overflow-hidden rounded-md border bg-navy-900/75 shadow-panel sm:min-h-28 lg:min-h-36 ${
                isActive ? "shadow-glow" : ""
              }`}
            >
              <div className="absolute inset-x-3 top-0 h-px bg-gold-300/40" />
              {isActive ? <div className="absolute inset-0 animate-scan bg-white/5" /> : null}
              <div
                className={`led-font relative z-10 flex h-[68%] w-[58%] items-center justify-center rounded-sm bg-black/35 text-5xl font-black leading-none text-slate-100 shadow-inner sm:text-6xl lg:text-7xl ${
                  isLocked ? "text-gold-300" : "text-slate-200"
                }`}
              >
                {isActive ? <SpinningDigit speed={settings.animationSpeed} /> : digit}
              </div>
            </motion.div>
          );
        })}
      </div>
      <p className="min-h-6 text-center font-mono text-sm uppercase tracking-[0.18em] text-slate-400">
        {status === "drawing" && activeDigitIndex !== null
          ? `Digit slot ${activeDigitIndex + 1} spinning`
          : status === "paused"
            ? "Draw paused"
            : status === "complete"
              ? "Winning stub locked"
              : "Ready for live draw"}
      </p>
    </section>
  );
};

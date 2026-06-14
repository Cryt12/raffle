import { useEffect, useMemo } from "react";
import { playTone } from "../utils/audio";
import { useRaffleStore } from "../store/useRaffleStore";

export const useDrawRunner = () => {
  const status = useRaffleStore((state) => state.status);
  const settings = useRaffleStore((state) => state.settings);
  const revealedDigits = useRaffleStore((state) => state.revealedDigits);
  const activeDigitIndex = useRaffleStore((state) => state.activeDigitIndex);
  const startDigitSpin = useRaffleStore((state) => state.startDigitSpin);
  const lockActiveDigit = useRaffleStore((state) => state.lockActiveDigit);

  const revealedCount = useMemo(
    () => revealedDigits.filter((digit) => digit !== "").length,
    [revealedDigits],
  );

  useEffect(() => {
    if (
      status !== "drawing" ||
      !settings.autoMode ||
      activeDigitIndex !== null ||
      revealedCount >= 6
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      startDigitSpin();
    }, 320);

    return () => window.clearTimeout(timer);
  }, [activeDigitIndex, revealedCount, settings.autoMode, startDigitSpin, status]);

  useEffect(() => {
    if (status !== "drawing" || activeDigitIndex === null) {
      return;
    }

    const speedFactor = Math.max(0.5, settings.animationSpeed);
    const lockDelay = Math.max(650, (settings.revealSpeed * 1000) / speedFactor);

    const timer = window.setTimeout(() => {
      lockActiveDigit();
      if (settings.soundEffects) {
        playTone(680 + activeDigitIndex * 80);
      }
    }, lockDelay);

    return () => window.clearTimeout(timer);
  }, [
    activeDigitIndex,
    lockActiveDigit,
    settings.animationSpeed,
    settings.revealSpeed,
    settings.soundEffects,
    status,
  ]);
};

import { useEffect, useMemo, useState } from "react";
import Confetti from "react-confetti";
import { Download, FileSpreadsheet, Hash, RotateCcw, Ticket, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { exportWinnerReportExcel, exportWinnerReportPdf } from "../services/exportService";
import { useRaffleStore } from "../store/useRaffleStore";

const useWindowSize = () => {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return size;
};

export const WinnerScreen = () => {
  const status = useRaffleStore((state) => state.status);
  const selectedWinner = useRaffleStore((state) => state.selectedWinner);
  const drawId = useRaffleStore((state) => state.drawId);
  const drawCompletedAt = useRaffleStore((state) => state.drawCompletedAt);
  const history = useRaffleStore((state) => state.history);
  const settings = useRaffleStore((state) => state.settings);
  const redrawWinner = useRaffleStore((state) => state.redrawWinner);
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(false);

  const latestEntry = useMemo(
    () => history.find((entry) => entry.drawId === drawId) ?? null,
    [drawId, history],
  );

  useEffect(() => {
    if (status !== "complete") {
      setShowConfetti(false);
      return;
    }

    setShowConfetti(true);
    const timer = window.setTimeout(
      () => setShowConfetti(false),
      settings.celebrationDuration * 1000,
    );
    return () => window.clearTimeout(timer);
  }, [settings.celebrationDuration, status]);

  if (status !== "complete" || !selectedWinner || !drawId || !drawCompletedAt) {
    return null;
  }

  const completedDate = new Date(drawCompletedAt);

  return (
    <section className="relative overflow-hidden rounded-md border border-gold-400/25 bg-navy-900/70 p-6 text-center shadow-glow sm:p-8">
      {showConfetti ? (
        <Confetti width={width} height={height} recycle={false} numberOfPieces={420} />
      ) : null}
      <div className="winner-spotlight" />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/60 bg-gold-400/15 text-gold-400 shadow-glow">
          <Trophy className="h-10 w-10" />
        </div>
        <p className="mt-5 text-sm font-black uppercase tracking-[0.28em] text-gold-300">
          Winner
        </p>
        <h2 className="mt-3 text-4xl font-black text-slate-100 sm:text-6xl">
          {selectedWinner.name}
        </h2>
        <div className="mx-auto mt-5 inline-flex items-center gap-3 rounded-full border border-gold-400/50 bg-navy-950/70 px-5 py-3 font-mono text-lg font-black text-gold-300">
          <Ticket className="h-5 w-5" />
          Stub Number: {selectedWinner.stubNumber}
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl gap-3 border-t border-gold-400/25 pt-6 sm:grid-cols-3">
          <div className="rounded-md bg-white/5 p-4">
            <Hash className="mx-auto h-5 w-5 text-gold-400" />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Draw ID
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-100">{drawId}</p>
          </div>
          <div className="rounded-md bg-white/5 p-4">
            <Ticket className="mx-auto h-5 w-5 text-aqua" />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Winning Number
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-100">
              {selectedWinner.stubNumber}
            </p>
          </div>
          <div className="rounded-md bg-white/5 p-4">
            <Trophy className="mx-auto h-5 w-5 text-coral" />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Draw Timestamp
            </p>
            <p className="mt-1 text-sm font-bold text-slate-100">
              {completedDate.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            className="gold-button justify-center"
            disabled={!latestEntry}
            onClick={() => latestEntry && exportWinnerReportPdf(latestEntry)}
          >
            <Download className="h-5 w-5" />
            Winner Report PDF
          </button>
          <button
            type="button"
            className="ghost-button justify-center"
            disabled={!latestEntry}
            onClick={() => latestEntry && exportWinnerReportExcel(latestEntry)}
          >
            <FileSpreadsheet className="h-5 w-5" />
            Excel Report
          </button>
          <button type="button" className="ghost-button justify-center" onClick={redrawWinner}>
            <RotateCcw className="h-5 w-5" />
            Redraw
          </button>
        </div>
      </motion.div>
    </section>
  );
};

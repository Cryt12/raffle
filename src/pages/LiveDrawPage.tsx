import { Maximize2, Radio, Users } from "lucide-react";
import { DrawControls } from "../components/DrawControls";
import { EliminationTable } from "../components/EliminationTable";
import { LotteryDisplay } from "../components/LotteryDisplay";
import { StatCard } from "../components/StatCard";
import { WinnerScreen } from "../components/WinnerScreen";
import { useDrawRunner } from "../hooks/useDrawRunner";
import { useFullscreen } from "../hooks/useFullscreen";
import { useRaffleStore } from "../store/useRaffleStore";

export const LiveDrawPage = () => {
  useDrawRunner();

  const participants = useRaffleStore((state) => state.participants);
  const eliminationSteps = useRaffleStore((state) => state.eliminationSteps);
  const status = useRaffleStore((state) => state.status);
  const selectedWinner = useRaffleStore((state) => state.selectedWinner);
  const drawId = useRaffleStore((state) => state.drawId);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const remaining = eliminationSteps[eliminationSteps.length - 1]?.remaining ?? participants.length;
  const currentStep = Math.max(0, eliminationSteps.length - 1);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-coral/35 bg-coral/10 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-coral">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            Live Broadcast
          </div>
          <h1 className="mt-4 text-4xl font-black text-slate-100 sm:text-6xl">
            Lucky Stub Draw
          </h1>
          <p className="mt-3 font-mono text-xl font-bold text-slate-300">
            {drawId ?? "Awaiting draw sequence"}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:min-w-[30rem]">
          <StatCard
            label="Participants"
            value={participants.length.toLocaleString()}
            detail="Loaded roster"
            icon={Users}
          />
          <StatCard
            label="Remaining"
            value={remaining.toLocaleString()}
            detail={`Step ${currentStep} of 6`}
            icon={Radio}
            accent="aqua"
          />
        </div>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[1fr_24rem]">
        <div className="space-y-7">
          <LotteryDisplay />
          <DrawControls />
          <button type="button" className="ghost-button mx-auto justify-center" onClick={toggleFullscreen}>
            <Maximize2 className="h-5 w-5" />
            {isFullscreen ? "Exit Full Screen" : "Full Screen Presenter"}
          </button>
          {status === "complete" && selectedWinner ? <WinnerScreen /> : null}
        </div>
        <EliminationTable />
      </div>
    </div>
  );
};

import { Activity, ListFilter, Trophy, Users } from "lucide-react";
import { FileUpload } from "../components/FileUpload";
import { StatCard } from "../components/StatCard";
import { useRaffleStore } from "../store/useRaffleStore";

export const DashboardPage = () => {
  const participants = useRaffleStore((state) => state.participants);
  const eliminationSteps = useRaffleStore((state) => state.eliminationSteps);
  const status = useRaffleStore((state) => state.status);
  const history = useRaffleStore((state) => state.history);
  const latestWinner = history[0];
  const currentStep = Math.max(0, eliminationSteps.length - 1);
  const remaining = eliminationSteps[eliminationSteps.length - 1]?.remaining ?? participants.length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-gold-300">
          Lucky Stub Draw
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-100 sm:text-6xl">Draw Dashboard</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          Manage participants and oversee live raffle broadcasts.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Participants"
          value={participants.length.toLocaleString()}
          detail="Loaded from Excel roster"
          icon={Users}
        />
        <StatCard
          label="Remaining"
          value={remaining.toLocaleString()}
          detail="Current prefix filter"
          icon={ListFilter}
          accent="aqua"
        />
        <StatCard
          label="Current Step"
          value={`${currentStep}/6`}
          detail={`Status: ${status.toUpperCase()}`}
          icon={Activity}
          accent="coral"
        />
        <StatCard
          label="Latest Winner"
          value={latestWinner?.winnerName ?? "None"}
          detail={latestWinner ? `Stub ${latestWinner.winnerNumber}` : "No completed draw"}
          icon={Trophy}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <FileUpload />
        <section className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h2 className="text-2xl font-black text-slate-100">Roster Preview</h2>
              <p className="mt-1 text-sm text-slate-400">
                Total Participants: {participants.length.toLocaleString()}
              </p>
            </div>
            <span className="rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-gold-300">
              Validated
            </span>
          </div>
          {participants.length === 0 ? (
            <div className="p-8 text-center text-slate-400">Upload a roster to begin.</div>
          ) : (
            <div className="max-h-[26rem] overflow-auto">
              <table className="w-full min-w-[28rem] text-left">
                <thead className="sticky top-0 bg-navy-800 text-xs uppercase tracking-[0.16em] text-slate-300">
                  <tr>
                    <th className="px-5 py-4">Participant Name</th>
                    <th className="px-5 py-4 text-right">Stub Number</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.slice(0, 100).map((participant) => (
                    <tr key={participant.stubNumber} className="border-t border-white/10">
                      <td className="px-5 py-4 font-semibold text-slate-100">{participant.name}</td>
                      <td className="px-5 py-4 text-right font-mono font-black text-gold-300">
                        {participant.stubNumber}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {participants.length > 100 ? (
                <p className="border-t border-white/10 p-4 text-sm text-slate-400">
                  Showing first 100 participants.
                </p>
              ) : null}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

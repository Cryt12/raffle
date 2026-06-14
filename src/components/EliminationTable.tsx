import { Trophy } from "lucide-react";
import { useRaffleStore } from "../store/useRaffleStore";

export const EliminationTable = () => {
  const eliminationSteps = useRaffleStore((state) => state.eliminationSteps);

  return (
    <section className="panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 p-5">
        <div>
          <h2 className="text-xl font-black text-slate-100">Elimination Log</h2>
          <p className="mt-1 text-sm text-slate-400">Live prefix filtering</p>
        </div>
        <Trophy className="h-6 w-6 text-gold-400" />
      </div>
      <div className="max-h-[31rem] overflow-auto">
        <table className="w-full min-w-[28rem] text-left">
          <thead className="sticky top-0 bg-navy-800 text-xs uppercase tracking-[0.16em] text-slate-300">
            <tr>
              <th className="px-5 py-4">Step</th>
              <th className="px-5 py-4">Pattern</th>
              <th className="px-5 py-4 text-right">Remaining</th>
            </tr>
          </thead>
          <tbody>
            {eliminationSteps.map((step) => {
              const finalStep = step.step === 6;
              return (
                <tr key={`${step.step}-${step.pattern}`} className="border-t border-white/10">
                  <td className="px-5 py-4 font-mono text-sm text-slate-300">
                    {step.step === 0 ? "Start" : step.step}
                  </td>
                  <td className="px-5 py-4 font-mono text-lg font-black text-gold-300">
                    {step.pattern}
                  </td>
                  <td className="px-5 py-4 text-right font-black text-slate-100">
                    {finalStep ? "Winner" : step.remaining.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

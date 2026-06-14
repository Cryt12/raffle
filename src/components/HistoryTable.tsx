import { Download, FileSpreadsheet, Trash2 } from "lucide-react";
import {
  exportDrawHistoryCsv,
  exportWinnerReportExcel,
  exportWinnerReportPdf,
} from "../services/exportService";
import { useRaffleStore } from "../store/useRaffleStore";

export const HistoryTable = () => {
  const history = useRaffleStore((state) => state.history);
  const removeHistoryItem = useRaffleStore((state) => state.removeHistoryItem);
  const clearHistory = useRaffleStore((state) => state.clearHistory);

  return (
    <section className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
        <div>
          <h2 className="text-2xl font-black text-slate-100">Draw History</h2>
          <p className="mt-1 text-sm text-slate-400">
            {history.length.toLocaleString()} completed draws
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="ghost-button"
            disabled={history.length === 0}
            onClick={() => exportDrawHistoryCsv(history)}
          >
            <Download className="h-5 w-5" />
            CSV History
          </button>
          <button
            type="button"
            className="ghost-button"
            disabled={history.length === 0}
            onClick={clearHistory}
          >
            <Trash2 className="h-5 w-5" />
            Clear
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="p-8 text-center text-slate-400">No completed draws yet.</div>
      ) : (
        <div className="overflow-auto">
          <table className="w-full min-w-[62rem] text-left">
            <thead className="bg-navy-800 text-xs uppercase tracking-[0.16em] text-slate-300">
              <tr>
                <th className="px-5 py-4">Draw</th>
                <th className="px-5 py-4">Timestamp</th>
                <th className="px-5 py-4">Winner</th>
                <th className="px-5 py-4">Stub</th>
                <th className="px-5 py-4 text-right">Participants</th>
                <th className="px-5 py-4 text-right">Exports</th>
              </tr>
            </thead>
            <tbody>
              {history.map((draw) => (
                <tr key={draw.drawId} className="border-t border-white/10">
                  <td className="px-5 py-4 font-mono text-sm text-gold-300">{draw.drawId}</td>
                  <td className="px-5 py-4 text-sm text-slate-300">
                    {new Date(draw.timestamp).toLocaleString()}
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-100">{draw.winnerName}</td>
                  <td className="px-5 py-4 font-mono font-black text-gold-300">
                    {draw.winnerNumber}
                  </td>
                  <td className="px-5 py-4 text-right font-bold text-slate-100">
                    {draw.participantCount.toLocaleString()}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => exportWinnerReportPdf(draw)}
                        title="Export PDF"
                        aria-label="Export PDF"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => exportWinnerReportExcel(draw)}
                        title="Export Excel"
                        aria-label="Export Excel"
                      >
                        <FileSpreadsheet className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="icon-button text-coral"
                        onClick={() => removeHistoryItem(draw.drawId)}
                        title="Remove"
                        aria-label="Remove draw"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

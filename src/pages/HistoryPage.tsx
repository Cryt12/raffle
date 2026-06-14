import { HistoryTable } from "../components/HistoryTable";

export const HistoryPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-gold-300">
          Local Archive
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-100 sm:text-6xl">History</h1>
      </div>
      <HistoryTable />
    </div>
  );
};

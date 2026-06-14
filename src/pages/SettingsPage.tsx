import { SettingsPanel } from "../components/SettingsPanel";

export const SettingsPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.24em] text-gold-300">
          Broadcast Controls
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-100 sm:text-6xl">Settings</h1>
      </div>
      <SettingsPanel />
    </div>
  );
};

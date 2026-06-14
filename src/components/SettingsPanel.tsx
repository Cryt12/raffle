import { Check, RotateCcw, Volume2, Wand2 } from "lucide-react";
import { DEFAULT_SETTINGS, useRaffleStore } from "../store/useRaffleStore";

export const SettingsPanel = () => {
  const settings = useRaffleStore((state) => state.settings);
  const updateSettings = useRaffleStore((state) => state.updateSettings);
  const resetSettings = useRaffleStore((state) => state.resetSettings);

  return (
    <section className="panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-100">Draw Settings</h2>
          <p className="mt-1 text-sm text-slate-400">Stored locally on this device</p>
        </div>
        <button type="button" className="ghost-button" onClick={resetSettings}>
          <RotateCcw className="h-5 w-5" />
          Reset
        </button>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <label className="setting-row">
          <span>
            <span className="setting-title">Reveal Speed</span>
            <span className="setting-value">{settings.revealSpeed.toFixed(1)}s per digit</span>
          </span>
          <input
            type="range"
            min={1}
            max={2}
            step={0.1}
            value={settings.revealSpeed}
            onChange={(event) => updateSettings({ revealSpeed: Number(event.target.value) })}
          />
        </label>

        <label className="setting-row">
          <span>
            <span className="setting-title">Animation Speed</span>
            <span className="setting-value">{settings.animationSpeed.toFixed(1)}x</span>
          </span>
          <input
            type="range"
            min={0.5}
            max={2}
            step={0.1}
            value={settings.animationSpeed}
            onChange={(event) => updateSettings({ animationSpeed: Number(event.target.value) })}
          />
        </label>

        <label className="setting-row">
          <span>
            <span className="setting-title">Celebration Duration</span>
            <span className="setting-value">{settings.celebrationDuration}s</span>
          </span>
          <input
            type="range"
            min={3}
            max={20}
            step={1}
            value={settings.celebrationDuration}
            onChange={(event) =>
              updateSettings({ celebrationDuration: Number(event.target.value) })
            }
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <button
            type="button"
            className={`toggle-button ${settings.autoMode ? "toggle-active" : ""}`}
            onClick={() => updateSettings({ autoMode: true })}
          >
            <Wand2 className="h-5 w-5" />
            Auto Mode
          </button>
          <button
            type="button"
            className={`toggle-button ${!settings.autoMode ? "toggle-active" : ""}`}
            onClick={() => updateSettings({ autoMode: false })}
          >
            <Check className="h-5 w-5" />
            Manual Mode
          </button>
          <button
            type="button"
            className={`toggle-button ${settings.soundEffects ? "toggle-active" : ""}`}
            onClick={() => updateSettings({ soundEffects: !settings.soundEffects })}
          >
            <Volume2 className="h-5 w-5" />
            Sound Effects
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-md border border-gold-400/20 bg-gold-400/10 p-4 text-sm text-slate-300">
        Defaults: {DEFAULT_SETTINGS.revealSpeed}s reveal, {DEFAULT_SETTINGS.animationSpeed}x
        animation, {DEFAULT_SETTINGS.celebrationDuration}s celebration.
      </div>
    </section>
  );
};

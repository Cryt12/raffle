import { useRef, useState } from "react";
import {
  FileSpreadsheet,
  Pause,
  Play,
  RefreshCcw,
  RotateCcw,
  StepForward,
  Upload,
} from "lucide-react";
import { parseParticipantsFromExcel } from "../services/excelService";
import { useRaffleStore } from "../store/useRaffleStore";

export const DrawControls = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const participants = useRaffleStore((state) => state.participants);
  const status = useRaffleStore((state) => state.status);
  const activeDigitIndex = useRaffleStore((state) => state.activeDigitIndex);
  const settings = useRaffleStore((state) => state.settings);
  const loadImportResult = useRaffleStore((state) => state.loadImportResult);
  const startDraw = useRaffleStore((state) => state.startDraw);
  const startDigitSpin = useRaffleStore((state) => state.startDigitSpin);
  const pauseDraw = useRaffleStore((state) => state.pauseDraw);
  const resumeDraw = useRaffleStore((state) => state.resumeDraw);
  const resetDraw = useRaffleStore((state) => state.resetDraw);
  const redrawWinner = useRaffleStore((state) => state.redrawWinner);

  const hasParticipants = participants.length > 0;
  const isRunning = status === "drawing";
  const isPaused = status === "paused";
  const canStart = hasParticipants && status !== "drawing" && status !== "paused";
  const canManualStep =
    isRunning && !settings.autoMode && activeDigitIndex === null && status !== "complete";

  const parseUpload = async (file: File) => {
    setUploadError(null);
    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      setUploadError("Upload an .xlsx or .xls workbook.");
      return;
    }

    setUploading(true);
    try {
      const result = await parseParticipantsFromExcel(file);
      loadImportResult(result);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Unable to read workbook.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="flex flex-col items-center gap-4">
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            void parseUpload(file);
          }
          event.currentTarget.value = "";
        }}
      />

      <div className="flex w-full max-w-4xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        <button
          type="button"
          className="ghost-button justify-center"
          onClick={() => inputRef.current?.click()}
          disabled={uploading || isRunning || isPaused}
        >
          <Upload className="h-5 w-5" />
          {uploading ? "Uploading" : "Upload Excel"}
        </button>
        <button type="button" className="gold-button justify-center" onClick={startDraw} disabled={!canStart}>
          <Play className="h-5 w-5" />
          Start Draw
        </button>
        {isPaused ? (
          <button type="button" className="ghost-button justify-center" onClick={resumeDraw}>
            <Play className="h-5 w-5" />
            Resume
          </button>
        ) : (
          <button type="button" className="ghost-button justify-center" onClick={pauseDraw} disabled={!isRunning}>
            <Pause className="h-5 w-5" />
            Pause
          </button>
        )}
        <button type="button" className="ghost-button justify-center" onClick={resetDraw}>
          <RotateCcw className="h-5 w-5" />
          Reset Draw
        </button>
        <button
          type="button"
          className="ghost-button justify-center"
          onClick={redrawWinner}
          disabled={!hasParticipants || isRunning || isPaused}
        >
          <RefreshCcw className="h-5 w-5" />
          Redraw Winner
        </button>
        {canManualStep ? (
          <button type="button" className="ghost-button justify-center" onClick={startDigitSpin}>
            <StepForward className="h-5 w-5" />
            Reveal Digit
          </button>
        ) : null}
      </div>
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
        <FileSpreadsheet className="h-4 w-4 text-gold-400" />
        {hasParticipants
          ? `${participants.length.toLocaleString()} participants loaded`
          : "No participant roster loaded"}
      </div>
      {uploadError ? (
        <p className="max-w-xl text-center text-sm font-semibold text-coral">{uploadError}</p>
      ) : null}
    </section>
  );
};

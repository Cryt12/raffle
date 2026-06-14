import { useRef, useState } from "react";
import type { DragEvent } from "react";
import { AlertTriangle, CheckCircle2, FileSpreadsheet, UploadCloud, X } from "lucide-react";
import { motion } from "framer-motion";
import { parseParticipantsFromExcel } from "../services/excelService";
import { useRaffleStore } from "../store/useRaffleStore";

export const FileUpload = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const loadImportResult = useRaffleStore((state) => state.loadImportResult);
  const validationErrors = useRaffleStore((state) => state.validationErrors);
  const importSummary = useRaffleStore((state) => state.importSummary);

  const parseFile = async (file: File) => {
    setFileError(null);

    if (!/\.(xlsx|xls)$/i.test(file.name)) {
      setFileError("Upload an .xlsx or .xls workbook.");
      return;
    }

    setIsParsing(true);
    try {
      const result = await parseParticipantsFromExcel(file);
      loadImportResult(result);
    } catch (error) {
      setFileError(error instanceof Error ? error.message : "Unable to read workbook.");
    } finally {
      setIsParsing(false);
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      void parseFile(file);
    }
  };

  return (
    <section className="panel overflow-hidden">
      <div
        className={`m-4 flex min-h-72 flex-col items-center justify-center rounded-md border border-dashed p-6 text-center transition ${
          isDragging
            ? "border-gold-400 bg-gold-400/10"
            : "border-gold-400/40 bg-navy-900/40"
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
      >
        <motion.div
          animate={{ y: isDragging ? -6 : 0, scale: isDragging ? 1.04 : 1 }}
          className="rounded-full bg-gold-400/15 p-4 text-gold-400"
        >
          <UploadCloud className="h-10 w-10" />
        </motion.div>
        <h2 className="mt-5 text-2xl font-black text-slate-100">Upload Roster</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-300">
          Drop an Excel workbook with Name and StubNumber columns.
        </p>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".xlsx,.xls"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              void parseFile(file);
            }
            event.currentTarget.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="gold-button mt-6"
          disabled={isParsing}
        >
          <FileSpreadsheet className="h-5 w-5" />
          {isParsing ? "Validating" : "Browse Files"}
        </button>
      </div>

      {(fileError || importSummary) && (
        <div className="border-t border-white/10 p-4">
          {fileError ? (
            <div className="flex items-start gap-3 rounded-md border border-coral/40 bg-coral/10 p-3 text-coral">
              <AlertTriangle className="mt-0.5 h-5 w-5" />
              <p className="text-sm font-semibold">{fileError}</p>
            </div>
          ) : null}

          {importSummary ? (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-aqua/40 bg-aqua/10 px-3 py-1 font-bold text-aqua">
                <CheckCircle2 className="h-4 w-4" />
                {importSummary.acceptedRows.toLocaleString()} accepted
              </span>
              <span className="text-slate-300">{importSummary.fileName}</span>
              {importSummary.rejectedRows > 0 ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-coral/40 bg-coral/10 px-3 py-1 font-bold text-coral">
                  <X className="h-4 w-4" />
                  {importSummary.rejectedRows.toLocaleString()} rejected
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      )}

      {validationErrors.length > 0 ? (
        <div className="max-h-56 overflow-auto border-t border-white/10 p-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-coral">
            Validation Errors
          </h3>
          <div className="mt-3 space-y-2">
            {validationErrors.slice(0, 20).map((error) => (
              <div
                key={`${error.row}-${error.field}-${error.value ?? ""}`}
                className="rounded-md bg-white/5 px-3 py-2 text-sm text-slate-300"
              >
                <span className="font-bold text-slate-100">Row {error.row}</span>{" "}
                <span className="text-slate-400">{error.field}</span>: {error.message}
                {error.value ? <span className="text-slate-500"> ({error.value})</span> : null}
              </div>
            ))}
            {validationErrors.length > 20 ? (
              <p className="text-sm text-slate-500">
                {validationErrors.length - 20} more errors hidden.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
};

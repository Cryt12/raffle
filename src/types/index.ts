export type DrawStatus = "idle" | "ready" | "drawing" | "paused" | "complete";

export interface Participant {
  id: string;
  name: string;
  stubNumber: string;
}

export interface ImportValidationError {
  row: number;
  field: "Name" | "StubNumber" | "File";
  message: string;
  value?: string;
}

export interface ImportSummary {
  fileName: string;
  totalRows: number;
  acceptedRows: number;
  rejectedRows: number;
  duplicateCount: number;
}

export interface ImportResult {
  participants: Participant[];
  errors: ImportValidationError[];
  summary: ImportSummary;
}

export interface EliminationStep {
  step: number;
  pattern: string;
  remaining: number;
  prefix: string;
}

export interface DrawHistory {
  drawId: string;
  timestamp: string;
  winnerName: string;
  winnerNumber: string;
  participantCount: number;
  eliminationSteps: {
    pattern: string;
    remaining: number;
  }[];
}

export interface DrawSettings {
  revealSpeed: number;
  animationSpeed: number;
  autoMode: boolean;
  soundEffects: boolean;
  celebrationDuration: number;
}

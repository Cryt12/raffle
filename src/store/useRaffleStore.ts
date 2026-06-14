import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  DrawHistory,
  DrawSettings,
  DrawStatus,
  EliminationStep,
  ImportResult,
  ImportValidationError,
  ImportSummary,
  Participant,
} from "../types";
import { blankDigits } from "../utils/stub";
import {
  createDrawId,
  createEliminationStep,
  createInitialEliminationStep,
  pickRandomParticipant,
} from "../utils/draw";

export const DEFAULT_SETTINGS: DrawSettings = {
  revealSpeed: 1.4,
  animationSpeed: 1,
  autoMode: true,
  soundEffects: false,
  celebrationDuration: 8,
};

interface RaffleState {
  participants: Participant[];
  validationErrors: ImportValidationError[];
  importSummary: ImportSummary | null;
  status: DrawStatus;
  selectedWinner: Participant | null;
  revealedDigits: string[];
  activeDigitIndex: number | null;
  eliminationSteps: EliminationStep[];
  drawId: string | null;
  drawStartedAt: string | null;
  drawCompletedAt: string | null;
  settings: DrawSettings;
  history: DrawHistory[];
  loadImportResult: (result: ImportResult) => void;
  clearImportErrors: () => void;
  startDraw: () => void;
  startDigitSpin: () => void;
  lockActiveDigit: () => void;
  pauseDraw: () => void;
  resumeDraw: () => void;
  resetDraw: () => void;
  redrawWinner: () => void;
  updateSettings: (settings: Partial<DrawSettings>) => void;
  resetSettings: () => void;
  clearHistory: () => void;
  removeHistoryItem: (drawId: string) => void;
}

const initialDrawState = {
  selectedWinner: null,
  revealedDigits: blankDigits(),
  activeDigitIndex: null,
  eliminationSteps: [] as EliminationStep[],
  drawId: null,
  drawStartedAt: null,
  drawCompletedAt: null,
};

const createHistoryEntry = (
  winner: Participant,
  drawId: string,
  timestamp: string,
  participantCount: number,
  eliminationSteps: EliminationStep[],
): DrawHistory => ({
  drawId,
  timestamp,
  winnerName: winner.name,
  winnerNumber: winner.stubNumber,
  participantCount,
  eliminationSteps: eliminationSteps.map((step) => ({
    pattern: step.pattern,
    remaining: step.remaining,
  })),
});

export const useRaffleStore = create<RaffleState>()(
  persist(
    (set, get) => ({
      participants: [],
      validationErrors: [],
      importSummary: null,
      status: "idle",
      ...initialDrawState,
      settings: DEFAULT_SETTINGS,
      history: [],

      loadImportResult: (result) => {
        set({
          participants: result.participants,
          validationErrors: result.errors,
          importSummary: result.summary,
          status: result.participants.length > 0 ? "ready" : "idle",
          ...initialDrawState,
          eliminationSteps:
            result.participants.length > 0
              ? [createInitialEliminationStep(result.participants.length)]
              : [],
        });
      },

      clearImportErrors: () => set({ validationErrors: [] }),

      startDraw: () => {
        const { participants } = get();
        if (participants.length === 0) {
          return;
        }

        const winner = pickRandomParticipant(participants);
        const drawId = createDrawId();
        set({
          selectedWinner: winner,
          status: "drawing",
          revealedDigits: blankDigits(),
          activeDigitIndex: null,
          eliminationSteps: [createInitialEliminationStep(participants.length)],
          drawId,
          drawStartedAt: new Date().toISOString(),
          drawCompletedAt: null,
        });
      },

      startDigitSpin: () => {
        const { status, selectedWinner, activeDigitIndex, revealedDigits } = get();
        const nextIndex = revealedDigits.findIndex((digit) => digit === "");

        if (status !== "drawing" || !selectedWinner || activeDigitIndex !== null || nextIndex === -1) {
          return;
        }

        set({ activeDigitIndex: nextIndex });
      },

      lockActiveDigit: () => {
        const {
          activeDigitIndex,
          drawId,
          participants,
          revealedDigits,
          selectedWinner,
          status,
          eliminationSteps,
          history,
        } = get();

        if (
          status !== "drawing" ||
          activeDigitIndex === null ||
          !selectedWinner ||
          !drawId ||
          revealedDigits[activeDigitIndex]
        ) {
          return;
        }

        const nextDigits = [...revealedDigits];
        nextDigits[activeDigitIndex] = selectedWinner.stubNumber[activeDigitIndex];
        const prefix = nextDigits.slice(0, activeDigitIndex + 1).join("");
        const nextStep = createEliminationStep(participants, prefix);
        const nextSteps = [...eliminationSteps, nextStep];
        const isComplete = activeDigitIndex === selectedWinner.stubNumber.length - 1;

        if (isComplete) {
          const completedAt = new Date().toISOString();
          const historyEntry = createHistoryEntry(
            selectedWinner,
            drawId,
            completedAt,
            participants.length,
            nextSteps,
          );

          set({
            revealedDigits: nextDigits,
            activeDigitIndex: null,
            eliminationSteps: nextSteps,
            status: "complete",
            drawCompletedAt: completedAt,
            history: [historyEntry, ...history].slice(0, 250),
          });
          return;
        }

        set({
          revealedDigits: nextDigits,
          activeDigitIndex: null,
          eliminationSteps: nextSteps,
        });
      },

      pauseDraw: () => {
        const { status } = get();
        if (status === "drawing") {
          set({ status: "paused" });
        }
      },

      resumeDraw: () => {
        const { status } = get();
        if (status === "paused") {
          set({ status: "drawing" });
        }
      },

      resetDraw: () => {
        const { participants } = get();
        set({
          status: participants.length > 0 ? "ready" : "idle",
          ...initialDrawState,
          eliminationSteps:
            participants.length > 0 ? [createInitialEliminationStep(participants.length)] : [],
        });
      },

      redrawWinner: () => {
        get().startDraw();
      },

      updateSettings: (settings) => {
        set((state) => ({
          settings: {
            ...state.settings,
            ...settings,
          },
        }));
      },

      resetSettings: () => set({ settings: DEFAULT_SETTINGS }),

      clearHistory: () => set({ history: [] }),

      removeHistoryItem: (drawId) => {
        set((state) => ({
          history: state.history.filter((item) => item.drawId !== drawId),
        }));
      },
    }),
    {
      name: "lucky-stub-draw",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        settings: state.settings,
        history: state.history,
      }),
    },
  ),
);

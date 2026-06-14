import { EliminationStep, Participant } from "../types";
import { formatPattern } from "./stub";

export const pickRandomParticipant = (participants: Participant[]): Participant => {
  const index = Math.floor(Math.random() * participants.length);
  return participants[index];
};

export const filterParticipantsByPrefix = (
  participants: Participant[],
  prefix: string,
): Participant[] => {
  if (!prefix) {
    return participants;
  }

  return participants.filter((participant) => participant.stubNumber.startsWith(prefix));
};

export const createInitialEliminationStep = (participantCount: number): EliminationStep => ({
  step: 0,
  pattern: "xxxxxx",
  remaining: participantCount,
  prefix: "",
});

export const createEliminationStep = (
  participants: Participant[],
  prefix: string,
): EliminationStep => ({
  step: prefix.length,
  pattern: formatPattern(prefix),
  remaining: filterParticipantsByPrefix(participants, prefix).length,
  prefix,
});

export const createDrawId = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LS-${timestamp}-${suffix}`;
};

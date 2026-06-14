export const STUB_LENGTH = 6;

export const isValidStubNumber = (value: string): boolean => {
  return new RegExp(`^\\d{${STUB_LENGTH}}$`).test(value);
};

export const normalizeStubNumber = (value: unknown, padNumeric = false): string => {
  if (typeof value === "number" && Number.isFinite(value)) {
    if (!Number.isInteger(value)) {
      return String(value);
    }

    return String(value).padStart(STUB_LENGTH, "0");
  }

  const text = String(value ?? "").trim();
  if (padNumeric && /^\d{1,6}$/.test(text)) {
    return text.padStart(STUB_LENGTH, "0");
  }

  return text;
};

export const formatPattern = (prefix: string): string => {
  return prefix.padEnd(STUB_LENGTH, "x");
};

export const blankDigits = (): string[] => Array.from({ length: STUB_LENGTH }, () => "");

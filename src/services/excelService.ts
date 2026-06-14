import * as XLSX from "xlsx";
import { ImportResult, ImportValidationError, Participant } from "../types";
import { isValidStubNumber, normalizeStubNumber } from "../utils/stub";

const normalizeHeader = (header: unknown): string => {
  return String(header ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
};

const readCellText = (cell: XLSX.CellObject | undefined): string => {
  if (!cell) {
    return "";
  }

  return String(cell.w ?? cell.v ?? "").trim();
};

const readStubCell = (cell: XLSX.CellObject | undefined): string => {
  if (!cell) {
    return "";
  }

  if (cell.t === "n") {
    return normalizeStubNumber(cell.v, true);
  }

  return normalizeStubNumber(cell.w ?? cell.v);
};

export const parseParticipantsFromExcel = async (file: File): Promise<ImportResult> => {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array", cellText: true });
  const sheetName = workbook.SheetNames[0];

  if (!sheetName) {
    throw new Error("The workbook does not contain any sheets.");
  }

  const sheet = workbook.Sheets[sheetName];
  const rangeRef = sheet["!ref"];

  if (!rangeRef) {
    throw new Error("The first sheet is empty.");
  }

  const range = XLSX.utils.decode_range(rangeRef);
  const headerRow = range.s.r;
  const headers = Array.from({ length: range.e.c - range.s.c + 1 }, (_, offset) => {
    const columnIndex = range.s.c + offset;
    const cell = sheet[XLSX.utils.encode_cell({ r: headerRow, c: columnIndex })] as
      | XLSX.CellObject
      | undefined;
    return normalizeHeader(readCellText(cell));
  });

  const nameOffset = headers.findIndex((header) => header === "name");
  const stubOffset = headers.findIndex(
    (header) => header === "stubnumber" || header === "stubno" || header === "stub",
  );

  if (nameOffset === -1 || stubOffset === -1) {
    throw new Error("Missing required columns. The first row must include Name and StubNumber.");
  }

  const nameColumn = range.s.c + nameOffset;
  const stubColumn = range.s.c + stubOffset;
  const participants: Participant[] = [];
  const errors: ImportValidationError[] = [];
  const seenStubs = new Map<string, number>();

  for (let rowIndex = headerRow + 1; rowIndex <= range.e.r; rowIndex += 1) {
    const excelRow = rowIndex + 1;
    const nameCell = sheet[XLSX.utils.encode_cell({ r: rowIndex, c: nameColumn })] as
      | XLSX.CellObject
      | undefined;
    const stubCell = sheet[XLSX.utils.encode_cell({ r: rowIndex, c: stubColumn })] as
      | XLSX.CellObject
      | undefined;

    const name = readCellText(nameCell);
    const stubNumber = readStubCell(stubCell);

    if (!name && !stubNumber) {
      continue;
    }

    if (!name) {
      errors.push({
        row: excelRow,
        field: "Name",
        message: "Participant name is required.",
      });
      continue;
    }

    if (!isValidStubNumber(stubNumber)) {
      errors.push({
        row: excelRow,
        field: "StubNumber",
        value: stubNumber,
        message: "StubNumber must be exactly 6 digits.",
      });
      continue;
    }

    const duplicateRow = seenStubs.get(stubNumber);
    if (duplicateRow) {
      errors.push({
        row: excelRow,
        field: "StubNumber",
        value: stubNumber,
        message: `Duplicate stub number. First seen on row ${duplicateRow}.`,
      });
      continue;
    }

    seenStubs.set(stubNumber, excelRow);
    participants.push({
      id: stubNumber,
      name,
      stubNumber,
    });
  }

  const duplicateCount = errors.filter((error) => error.message.startsWith("Duplicate")).length;

  return {
    participants,
    errors,
    summary: {
      fileName: file.name,
      totalRows: Math.max(0, range.e.r - headerRow),
      acceptedRows: participants.length,
      rejectedRows: errors.length,
      duplicateCount,
    },
  };
};

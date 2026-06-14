import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { DrawHistory } from "../types";
import { csvEscape, downloadBlob } from "../utils/download";

const formatFileDate = (timestamp: string): string => {
  return new Date(timestamp).toISOString().replace(/[:.]/g, "-");
};

export const exportWinnerReportPdf = (history: DrawHistory): void => {
  const doc = new jsPDF();
  const date = new Date(history.timestamp);

  doc.setFillColor(4, 18, 38);
  doc.rect(0, 0, 210, 297, "F");
  doc.setTextColor(248, 207, 85);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text("Lucky Stub Draw", 20, 28);

  doc.setTextColor(232, 238, 255);
  doc.setFontSize(18);
  doc.text("Winner Report", 20, 44);

  doc.setDrawColor(248, 207, 85);
  doc.line(20, 52, 190, 52);

  doc.setFontSize(14);
  doc.setFont("helvetica", "normal");
  doc.text(`Draw ID: ${history.drawId}`, 20, 68);
  doc.text(`Timestamp: ${date.toLocaleString()}`, 20, 80);
  doc.text(`Participant Count: ${history.participantCount.toLocaleString()}`, 20, 92);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(248, 207, 85);
  doc.text(history.winnerName, 20, 116);
  doc.setFontSize(18);
  doc.text(`Stub Number: ${history.winnerNumber}`, 20, 130);

  doc.setTextColor(232, 238, 255);
  doc.setFontSize(13);
  doc.text("Elimination Steps", 20, 156);
  doc.setFont("courier", "normal");
  history.eliminationSteps.forEach((step, index) => {
    doc.text(
      `${String(index).padStart(2, "0")}  ${step.pattern}  ${step.remaining.toLocaleString()}`,
      20,
      170 + index * 8,
    );
  });

  doc.save(`winner-report-${history.drawId}-${formatFileDate(history.timestamp)}.pdf`);
};

export const exportWinnerReportExcel = (history: DrawHistory): void => {
  const workbook = XLSX.utils.book_new();
  const summaryRows = [
    ["Draw ID", history.drawId],
    ["Timestamp", history.timestamp],
    ["Winner Name", history.winnerName],
    ["Winner Stub Number", history.winnerNumber],
    ["Participant Count", history.participantCount],
  ];
  const eliminationRows = history.eliminationSteps.map((step, index) => ({
    Step: index === 0 ? "Start" : index,
    Pattern: step.pattern,
    Remaining: step.remaining,
  }));

  XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(summaryRows), "Winner");
  XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(eliminationRows),
    "Elimination Steps",
  );
  XLSX.writeFile(
    workbook,
    `winner-report-${history.drawId}-${formatFileDate(history.timestamp)}.xlsx`,
  );
};

export const exportDrawHistoryCsv = (history: DrawHistory[]): void => {
  const header = [
    "Draw ID",
    "Timestamp",
    "Winner Name",
    "Winner Stub Number",
    "Participant Count",
    "Elimination Steps",
  ];
  const rows = history.map((draw) => [
    draw.drawId,
    draw.timestamp,
    draw.winnerName,
    draw.winnerNumber,
    draw.participantCount,
    draw.eliminationSteps
      .map((step) => `${step.pattern}:${step.remaining}`)
      .join(" | "),
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((value) => csvEscape(value)).join(","))
    .join("\n");

  downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), "lucky-stub-draw-history.csv");
};

"use client";

import { toast } from "sonner";
import { slugify } from "@/lib/slug";
import { RESUME_EXPORT_ID } from "@/lib/pdf/constants";

function fileNameFromResume(name?: string) {
  return `${slugify(name || "resume")}.pdf`;
}

function getExportNode() {
  return document.getElementById(RESUME_EXPORT_ID);
}

const CUT_BANDS = 8;
const QUIET_DELTA = 10;
const MIN_GAP_ROWS = 4;

function maxBandDelta(previous: Uint8ClampedArray, current: Uint8ClampedArray, width: number) {
  const bandWidth = Math.max(1, Math.floor(width / CUT_BANDS));
  let worst = 0;

  for (let band = 0; band < CUT_BANDS; band += 1) {
    const startX = band * bandWidth;
    const endX = band === CUT_BANDS - 1 ? width : startX + bandWidth;
    let total = 0;
    let samples = 0;

    for (let x = startX; x < endX; x += 2) {
      const index = x * 4;
      total +=
        Math.abs(previous[index] - current[index]) +
        Math.abs(previous[index + 1] - current[index + 1]) +
        Math.abs(previous[index + 2] - current[index + 2]);
      samples += 1;
    }

    worst = Math.max(worst, samples === 0 ? 0 : total / samples);
  }

  return worst;
}

function findSafeCutY(
  context: CanvasRenderingContext2D,
  width: number,
  startY: number,
  preferredY: number,
) {
  const minY = startY + Math.round((preferredY - startY) * 0.55);
  if (preferredY - minY < MIN_GAP_ROWS) {
    return preferredY;
  }

  const sampleTop = Math.max(startY, minY - 1);
  const strip = context.getImageData(0, sampleTop, width, preferredY - sampleTop + 1);
  const rowSize = width * 4;
  const rowCount = strip.height;
  const scores = new Float64Array(rowCount);

  for (let row = 1; row < rowCount; row += 1) {
    const previous = strip.data.subarray((row - 1) * rowSize, row * rowSize);
    const current = strip.data.subarray(row * rowSize, (row + 1) * rowSize);
    scores[row] = maxBandDelta(previous, current, width);
  }

  const yForRow = (row: number) => sampleTop + row;

  for (let row = rowCount - 1; row >= 1; row -= 1) {
    if (scores[row] > QUIET_DELTA || yForRow(row) < minY) {
      continue;
    }

    let start = row;
    while (start > 1 && scores[start - 1] <= QUIET_DELTA && yForRow(start - 1) >= minY) {
      start -= 1;
    }

    const gap = row - start + 1;
    if (gap >= MIN_GAP_ROWS) {
      return yForRow(start + Math.floor(gap * 0.55));
    }

    row = start;
  }

  let bestRow = rowCount - 1;
  let bestScore = Number.POSITIVE_INFINITY;
  for (let row = 1; row < rowCount; row += 1) {
    if (yForRow(row) < minY) continue;
    if (scores[row] < bestScore) {
      bestScore = scores[row];
      bestRow = row;
    }
  }

  return yForRow(bestRow);
}

function sliceCanvas(source: HTMLCanvasElement, startY: number, endY: number) {
  const height = Math.max(1, endY - startY);
  const page = document.createElement("canvas");
  page.width = source.width;
  page.height = height;
  const context = page.getContext("2d");
  if (!context) {
    throw new Error("Could not slice the resume for PDF export.");
  }
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, page.width, height);
  context.drawImage(source, 0, startY, source.width, height, 0, 0, source.width, height);
  return page;
}

export function printResume() {
  const node = getExportNode();
  if (!node) {
    toast.error("Resume preview is not ready to print yet.");
    return;
  }

  document.body.classList.add("resume-printing");
  const done = () => {
    document.body.classList.remove("resume-printing");
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  window.print();
}

export async function downloadResumePdf(name?: string) {
  const node = getExportNode();
  if (!node) {
    toast.error("Resume preview is not ready to export yet.");
    return;
  }

  const toastId = toast.loading("Preparing PDF...");

  try {
    await document.fonts.ready;
    const html2canvas = (await import("html2canvas-pro")).default;
    const { jsPDF } = await import("jspdf");

    const canvas = await html2canvas(node, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      width: node.scrollWidth,
      height: node.scrollHeight,
      windowWidth: node.scrollWidth,
      windowHeight: node.scrollHeight,
      onclone: (clonedDoc) => {
        const offscreen = clonedDoc.querySelector(".resume-export-offscreen");
        if (offscreen instanceof HTMLElement) {
          offscreen.style.position = "static";
          offscreen.style.left = "0";
          offscreen.style.top = "0";
        }
        const root = clonedDoc.getElementById(RESUME_EXPORT_ID);
        if (root) {
          root.style.position = "static";
          root.style.left = "0";
          root.style.width = "210mm";
          root.style.background = "#ffffff";
        }
      },
    });

    const pdf = new jsPDF({
      unit: "mm",
      format: "a4",
      orientation: "portrait",
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const pageHeightPx = Math.floor((canvas.width * pageHeight) / pageWidth);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      throw new Error("Could not read the resume preview.");
    }

    const cuts: number[] = [0];
    let cursor = 0;

    while (cursor < canvas.height - 2) {
      const remaining = canvas.height - cursor;
      if (remaining <= pageHeightPx + 2) {
        cuts.push(canvas.height);
        break;
      }

      const preferred = Math.min(canvas.height, cursor + pageHeightPx);
      const cut = findSafeCutY(context, canvas.width, cursor, preferred);
      cursor = cut <= cursor + 24 ? preferred : cut;
      cuts.push(cursor);
    }

    cuts.slice(0, -1).forEach((startY, index) => {
      const endY = cuts[index + 1] ?? canvas.height;
      const slice = sliceCanvas(canvas, startY, endY);
      const sliceHeightMm = (slice.height * pageWidth) / slice.width;
      if (index > 0) {
        pdf.addPage();
      }
      pdf.addImage(slice, "PNG", 0, 0, pageWidth, sliceHeightMm, undefined, "FAST");
    });

    pdf.save(fileNameFromResume(name));
    toast.success("PDF downloaded", { id: toastId });
  } catch (error) {
    console.error(error);
    toast.error("Could not create the PDF. Try Print Resume instead.", { id: toastId });
  }
}

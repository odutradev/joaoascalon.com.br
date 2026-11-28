export const downloadFile = (content: BlobPart, fileName: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

const escapeCsvCell = (value: string): string =>
  /[";\n]/.test(value) ? `"${value.replace(/"/g, "\"\"")}"` : value;

// Separador ";" e BOM para o Excel em pt-BR abrir com acentos e colunas corretas
export const buildCsv = (rows: string[][]): string =>
  "﻿" + rows.map((row) => row.map(escapeCsvCell).join(";")).join("\r\n");

export const slugify = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

import ExcelJS from "exceljs";
import path from "node:path";
import fs from "node:fs";

export interface EstimateLine {
  name: string;
  qty: number;
  price: number;
  total: number;
}

export interface EstimateZone {
  zone: string;
  items: EstimateLine[];
  zoneTotal: number;
}

export interface EstimateData {
  zones: EstimateZone[];
  decorTotal: number;
  montazh: number;
  demontazh: number;
  transport: number;
  grandTotal: number;
  date?: string;
  clientName?: string;
  clientPhone?: string;
}

function fmtNum(n: number): string {
  return n.toLocaleString("ru-RU");
}

export async function generateExcelBuffer(data: EstimateData): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Ксения Климина — Свадебный декоратор";
  const ws = wb.addWorksheet("Смета");

  ws.columns = [
    { width: 52 },
    { width: 10 },
    { width: 32 },
    { width: 18 },
  ];

  const ROSE = "FFA8446C";
  const DARK = "FF1A1A1A";
  const DARK2 = "FF2A2A2A";
  const WHITE = "FFFFFFFF";
  const GRAY = "FF888888";
  const LIGHT_ROSE = "FFFFF0F5";

  let rowNum = 1;

  // ── Logo row ──────────────────────────────────────────
  const logoPath = path.resolve(process.cwd(), "src/assets/logo.png");
  if (fs.existsSync(logoPath)) {
    const logoBuffer = fs.readFileSync(logoPath);
    const imageId = wb.addImage({ buffer: logoBuffer, extension: "png" });
    ws.addImage(imageId, {
      tl: { col: 0, row: 0 },
      ext: { width: 150, height: 70 },
    });
    rowNum += 3; // leave space for logo
  }

  // ── Header ────────────────────────────────────────────
  const titleRow = ws.getRow(rowNum++);
  const titleCell = titleRow.getCell(1);
  titleCell.value = "Ксения Климина — Свадебный декоратор, Уфа";
  titleCell.font = { bold: true, size: 14, color: { argb: ROSE } };
  ws.mergeCells(`A${titleRow.number}:D${titleRow.number}`);

  const dateRow = ws.getRow(rowNum++);
  dateRow.getCell(1).value = `Смета оформления от ${data.date || new Date().toLocaleDateString("ru-RU")}`;
  dateRow.getCell(1).font = { size: 10, color: { argb: GRAY } };

  if (data.clientName || data.clientPhone) {
    const clientRow = ws.getRow(rowNum++);
    const parts = [data.clientName, data.clientPhone].filter(Boolean);
    clientRow.getCell(1).value = `Клиент: ${parts.join(" · ")}`;
    clientRow.getCell(1).font = { size: 10, bold: true };
  }

  rowNum++; // empty

  // ── Column headers ────────────────────────────────────
  const headerRow = ws.getRow(rowNum++);
  const headers = ["Позиция", "Кол-во", "Цена за ед., ₽", "Сумма, ₽"];
  headers.forEach((h, i) => {
    const cell = headerRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, color: { argb: WHITE }, size: 10 };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: ROSE } };
    cell.alignment = { horizontal: i > 0 ? "center" : "left", vertical: "middle" };
    cell.border = {
      bottom: { style: "thin", color: { argb: ROSE } },
    };
  });
  headerRow.height = 22;

  // ── Zones ─────────────────────────────────────────────
  for (const zone of data.zones) {
    if (zone.items.length === 0) continue;

    const zoneHeaderRow = ws.getRow(rowNum++);
    const zc = zoneHeaderRow.getCell(1);
    zc.value = zone.zone;
    zc.font = { bold: true, size: 11, color: { argb: WHITE } };
    zc.fill = { type: "pattern", pattern: "solid", fgColor: { argb: DARK } };
    ws.mergeCells(`A${zoneHeaderRow.number}:D${zoneHeaderRow.number}`);
    zoneHeaderRow.height = 20;

    for (const item of zone.items) {
      const itemRow = ws.getRow(rowNum++);
      itemRow.getCell(1).value = "  " + item.name;
      itemRow.getCell(1).font = { size: 10 };
      itemRow.getCell(2).value = item.qty;
      itemRow.getCell(2).alignment = { horizontal: "center" };
      itemRow.getCell(3).value = item.price;
      itemRow.getCell(3).numFmt = "#,##0";
      itemRow.getCell(3).alignment = { horizontal: "right" };
      itemRow.getCell(4).value = item.total;
      itemRow.getCell(4).numFmt = "#,##0";
      itemRow.getCell(4).alignment = { horizontal: "right" };
      itemRow.getCell(4).font = { size: 10 };
      itemRow.eachCell({ includeEmpty: false }, (cell) => {
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF9F9F9" } };
      });
    }

    const zoneTotalRow = ws.getRow(rowNum++);
    zoneTotalRow.getCell(3).value = `Итого: ${zone.zone}`;
    zoneTotalRow.getCell(3).font = { italic: true, size: 10, color: { argb: GRAY } };
    zoneTotalRow.getCell(4).value = zone.zoneTotal;
    zoneTotalRow.getCell(4).numFmt = "#,##0";
    zoneTotalRow.getCell(4).font = { italic: true, bold: true, size: 10 };
    zoneTotalRow.getCell(4).alignment = { horizontal: "right" };
    zoneTotalRow.getCell(4).fill = {
      type: "pattern", pattern: "solid", fgColor: { argb: LIGHT_ROSE },
    };

    rowNum++; // empty
  }

  rowNum++; // extra empty

  // ── Totals ────────────────────────────────────────────
  const addSummaryRow = (
    label: string,
    value: number,
    bold = false,
    bgArgb?: string,
    textArgb?: string,
  ) => {
    const row = ws.getRow(rowNum++);
    row.getCell(3).value = label;
    row.getCell(3).font = {
      bold, size: bold ? 12 : 10,
      color: { argb: textArgb || (bold ? ROSE : DARK) },
    };
    row.getCell(4).value = value;
    row.getCell(4).numFmt = "#,##0";
    row.getCell(4).font = {
      bold, size: bold ? 12 : 10,
      color: { argb: textArgb || (bold ? ROSE : DARK) },
    };
    row.getCell(4).alignment = { horizontal: "right" };
    if (bgArgb) {
      [3, 4].forEach((c) => {
        row.getCell(c).fill = { type: "pattern", pattern: "solid", fgColor: { argb: bgArgb } };
      });
    }
    row.height = bold ? 24 : 18;
  };

  addSummaryRow("ИТОГО за декор", data.decorTotal, true, DARK2, WHITE);
  addSummaryRow("Монтаж (20% от суммы декора)", data.montazh);
  addSummaryRow("Демонтаж (10% от суммы декора)", data.demontazh);
  addSummaryRow("Транспортные расходы", data.transport);
  rowNum++;
  addSummaryRow("ИТОГОВАЯ СТОИМОСТЬ", data.grandTotal, true, ROSE, WHITE);

  rowNum += 2;
  const footerRow = ws.getRow(rowNum);
  footerRow.getCell(1).value =
    "* Расчёт является предварительным. Точная стоимость обсуждается индивидуально.";
  footerRow.getCell(1).font = { size: 9, italic: true, color: { argb: GRAY } };

  const buffer = await wb.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

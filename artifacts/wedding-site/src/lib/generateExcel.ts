import * as XLSX from "xlsx";
import { PRICES } from "@/config/prices";

export interface CalcState {
  activeZones: Record<string, boolean>;
  // Presidium
  presBackdrop: string;
  presArches: number;
  presColumns: number;
  presHalfArches: number;
  presTable: string;
  presLive: number;
  presArt: number;
  presNatCandles: number;
  presElecCandles: number;
  // Ceremony
  cerPodium: string;
  cerBackdrop: string;
  cerArches: number;
  cerColumns: number;
  cerHalfArches: number;
  cerLive: number;
  cerArt: number;
  cerCarpetType: string;
  cerCarpetLen: number;
  // Guest Tables
  gtTablecloths: number;
  gtNapkins: number;
  gtLive: number;
  gtArt: number;
  gtNatCandles: number;
  gtElecCandles: number;
  // Photo Zone
  photoBackdrop: string;
  photoArchSets: number;
  photoLive: number;
  photoArt: number;
  // Welcome Zone
  welElements: string[];
  welSeating: boolean;
  welTablecloths: number;
  welLive: number;
  welArt: number;
  // Ceilings
  ceilWidth: number;
  ceilLength: number;
  ceilTreatment: string;
  ceilChandeliers: number;
  // Furniture
  furChairs: number;
  furSofas: number;
  furCarpets: number;
  furArmchairs: number;
  furLamps: number;
  furTables: number;
}

type Row = (string | number)[];

const TRANSPORT = 10000;
const MONTAZH_PCT = 0.20;
const DEMONTAZH_PCT = 0.10;

function addItem(
  rows: Row[],
  name: string,
  qty: number,
  price: number,
): void {
  if (qty <= 0) return;
  rows.push([name, qty, price, qty * price]);
}

function addSingleItem(
  rows: Row[],
  name: string,
  price: number,
): void {
  rows.push([name, 1, price, price]);
}

function buildZoneRows(state: CalcState): { zone: string; rows: Row[]; total: number }[] {
  const zones: { zone: string; rows: Row[]; total: number }[] = [];

  // ── ПРЕЗИДИУМ ──────────────────────────────────────────
  if (state.activeZones.presidium) {
    const rows: Row[] = [];
    const bd: Record<string, string> = {
      banner4x3: "Задний фон — Баннер 4×3",
      fabric4x4: "Задний фон — Ткань однотон в 1 слой 4×4",
      fabricBanner: "Задний фон — Ткань + баннер",
    };
    if (state.presBackdrop !== "none" && bd[state.presBackdrop]) {
      addSingleItem(rows, bd[state.presBackdrop], PRICES.presidium.backdrop[state.presBackdrop as keyof typeof PRICES.presidium.backdrop] || 0);
    }
    addItem(rows, "Конструкция — Арка", state.presArches, PRICES.presidium.constructions.arch);
    addItem(rows, "Конструкция — Колонна", state.presColumns, PRICES.presidium.constructions.column);
    addItem(rows, "Конструкция — Полуарка", state.presHalfArches, PRICES.presidium.constructions.halfArch);
    const tbl: Record<string, string> = {
      designer: "Стол — Дизайнерский",
      velvetTablecloth: "Стол — Бархатная скатерть",
      doubleTablecloth: "Стол — Скатерть двойная/с воланами/кружевом",
    };
    if (state.presTable !== "none" && tbl[state.presTable]) {
      addSingleItem(rows, tbl[state.presTable], PRICES.presidium.table[state.presTable as keyof typeof PRICES.presidium.table] || 0);
    }
    addItem(rows, "Флористика — Живые цветы", state.presLive, PRICES.presidium.flowers.live);
    addItem(rows, "Флористика — Искусственные цветы", state.presArt, PRICES.presidium.flowers.artificial);
    addItem(rows, "Свечи — Натуральные в подставке", state.presNatCandles, PRICES.presidium.candles.natural);
    addItem(rows, "Свечи — Электронные", state.presElecCandles, PRICES.presidium.candles.electronic);
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Президиум (стол молодых)", rows, total });
  }

  // ── ЦЕРЕМОНИЯ ─────────────────────────────────────────
  if (state.activeZones.ceremony) {
    const rows: Row[] = [];
    const pod: Record<string, string> = {
      round3m: "Подиум — Круглый d=3 м",
      square3x3: "Подиум — Квадратный 3×3 м",
      rect3x6: "Подиум — Прямоугольный 3×6 м",
    };
    if (state.cerPodium !== "none" && pod[state.cerPodium]) {
      addSingleItem(rows, pod[state.cerPodium], PRICES.ceremony.podium[state.cerPodium as keyof typeof PRICES.ceremony.podium] || 0);
    }
    const cbd: Record<string, string> = {
      fabric: "Задний фон — Ткань",
      banner: "Задний фон — Баннер",
      fabricBanner: "Задний фон — Ткань + баннер",
    };
    if (state.cerBackdrop !== "none" && cbd[state.cerBackdrop]) {
      addSingleItem(rows, cbd[state.cerBackdrop], PRICES.ceremony.backdrop[state.cerBackdrop as keyof typeof PRICES.ceremony.backdrop] || 0);
    }
    addItem(rows, "Конструкция — Арка", state.cerArches, PRICES.ceremony.constructions.arch);
    addItem(rows, "Конструкция — Колонна", state.cerColumns, PRICES.ceremony.constructions.column);
    addItem(rows, "Конструкция — Полуарка", state.cerHalfArches, PRICES.ceremony.constructions.halfArch);
    addItem(rows, "Флористика — Живые цветы", state.cerLive, PRICES.ceremony.flowers.live);
    addItem(rows, "Флористика — Искусственные цветы", state.cerArt, PRICES.ceremony.flowers.artificial);
    if (state.cerCarpetType !== "none" && state.cerCarpetLen > 0) {
      const carpetNames: Record<string, string> = {
        velvet: "Дорожка — Бархат",
        white: "Дорожка — Белая",
        mirror: "Дорожка — Зеркальный/чёрный ПВХ",
      };
      const pricePerM = PRICES.ceremony.carpet[state.cerCarpetType as keyof typeof PRICES.ceremony.carpet] || 0;
      rows.push([
        `${carpetNames[state.cerCarpetType] || "Дорожка"} (${state.cerCarpetLen} м)`,
        state.cerCarpetLen,
        pricePerM,
        state.cerCarpetLen * pricePerM,
      ]);
    }
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Выездная церемония", rows, total });
  }

  // ── СТОЛЫ ГОСТЕЙ ──────────────────────────────────────
  if (state.activeZones.guestTables) {
    const rows: Row[] = [];
    addItem(rows, "Скатерть бархатная", state.gtTablecloths, PRICES.guestTables.tablecloth);
    addItem(rows, "Салфетка", state.gtNapkins, PRICES.guestTables.napkin);
    addItem(rows, "Флористика — Живые цветы", state.gtLive, PRICES.guestTables.flowers.live);
    addItem(rows, "Флористика — Искусственные цветы", state.gtArt, PRICES.guestTables.flowers.artificial);
    addItem(rows, "Свечи — Натуральные в подставке", state.gtNatCandles, PRICES.guestTables.candles.natural);
    addItem(rows, "Свечи — Электронные", state.gtElecCandles, PRICES.guestTables.candles.electronic);
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Столы гостей", rows, total });
  }

  // ── ФОТОЗОНА ──────────────────────────────────────────
  if (state.activeZones.photoZone) {
    const rows: Row[] = [];
    const phbd: Record<string, string> = {
      fabric: "Фон — Ткань",
      banner: "Фон — Баннер",
      fabricBanner: "Фон — Ткань + баннер",
    };
    if (state.photoBackdrop !== "none" && phbd[state.photoBackdrop]) {
      addSingleItem(rows, phbd[state.photoBackdrop], PRICES.photoZone.backdrop[state.photoBackdrop as keyof typeof PRICES.photoZone.backdrop] || 0);
    }
    addItem(rows, "Арка + 2 колонны (комплект)", state.photoArchSets, PRICES.photoZone.archSet);
    addItem(rows, "Флористика — Живые цветы", state.photoLive, PRICES.photoZone.flowers.live);
    addItem(rows, "Флористика — Искусственные цветы", state.photoArt, PRICES.photoZone.flowers.artificial);
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Фотозона", rows, total });
  }

  // ── ВЕЛКОМ ЗОНА ───────────────────────────────────────
  if (state.activeZones.welcome) {
    const rows: Row[] = [];
    const elLabels: Record<string, string> = {
      mirror: "Зеркало",
      poster: "Плакат «Добро пожаловать» в цветах свадьбы",
      sign: "Знак «Направление»",
      fabricSign: "Ткань с индивидуальной надписью",
    };
    for (const el of state.welElements) {
      const price = PRICES.welcomeZone.element[el as keyof typeof PRICES.welcomeZone.element] || 0;
      if (price > 0) addSingleItem(rows, elLabels[el] || el, price);
    }
    if (state.welSeating) addSingleItem(rows, "План рассадки стандарт", PRICES.welcomeZone.seatingChart);
    addItem(rows, "Фуршет — Скатерть", state.welTablecloths, PRICES.welcomeZone.buffet.tablecloth);
    addItem(rows, "Фуршет — Живая флористика", state.welLive, PRICES.welcomeZone.buffet.liveFlowers);
    addItem(rows, "Фуршет — Искусственная флористика", state.welArt, PRICES.welcomeZone.buffet.artFlowers);
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Велком зона", rows, total });
  }

  // ── ПОТОЛКИ ───────────────────────────────────────────
  if (state.activeZones.ceilings) {
    const rows: Row[] = [];
    const area = state.ceilWidth * state.ceilLength;
    if (state.ceilTreatment !== "none" && area > 0) {
      const trtNames: Record<string, string> = {
        fabric: "Покрытие — Ткань",
        greenery: "Покрытие — Зелень",
        gauze: "Покрытие — Кисея",
      };
      const priceM2 = PRICES.ceilings[state.ceilTreatment as keyof typeof PRICES.ceilings] as number || 0;
      rows.push([
        `${trtNames[state.ceilTreatment] || "Покрытие"} (${area.toFixed(1)} м²)`,
        area,
        priceM2,
        area * priceM2,
      ]);
    }
    addItem(rows, "Люстра", state.ceilChandeliers, PRICES.ceilings.chandelier);
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Потолки", rows, total });
  }

  // ── МЕБЕЛЬ ────────────────────────────────────────────
  if (state.activeZones.furniture) {
    const rows: Row[] = [];
    addItem(rows, "Стул", state.furChairs, PRICES.furniture.chair);
    addItem(rows, "Диван", state.furSofas, PRICES.furniture.sofa);
    addItem(rows, "Ковёр", state.furCarpets, PRICES.furniture.carpet);
    addItem(rows, "Кресло", state.furArmchairs, PRICES.furniture.armchair);
    addItem(rows, "Торшер / лампа", state.furLamps, PRICES.furniture.lamp);
    addItem(rows, "Кофейный столик", state.furTables, PRICES.furniture.coffeeTable);
    const total = rows.reduce((s, r) => s + (r[3] as number), 0);
    zones.push({ zone: "Аренда мебели", rows, total });
  }

  return zones;
}

function fmtRub(n: number): string {
  return n.toLocaleString("ru-RU") + " ₽";
}

export interface TelegramEstimate {
  text: string;
  decorTotal: number;
  montazh: number;
  demontazh: number;
  transport: number;
  grandTotal: number;
}

export function buildTelegramEstimate(state: CalcState): TelegramEstimate {
  const zones = buildZoneRows(state);
  const decorTotal = zones.reduce((s, z) => s + z.total, 0);
  const montazh = Math.round(decorTotal * MONTAZH_PCT);
  const demontazh = Math.round(decorTotal * DEMONTAZH_PCT);
  const grandTotal = decorTotal + montazh + demontazh + TRANSPORT;

  const lines: string[] = [];

  for (const { zone, rows, total } of zones) {
    if (rows.length === 0) continue;
    lines.push(`\n🎀 <b>${zone}:</b>`);
    for (const row of rows) {
      const name = String(row[0]).trim();
      const qty = row[1] as number;
      const sum = row[3] as number;
      lines.push(`  • ${name}${qty > 1 ? ` × ${qty}` : ""}: ${fmtRub(sum)}`);
    }
    lines.push(`  <i>Итого: ${fmtRub(total)}</i>`);
  }

  lines.push("");
  lines.push(`💰 <b>Итого за декор: ${fmtRub(decorTotal)}</b>`);
  lines.push(`🔧 Монтаж (20%): ${fmtRub(montazh)}`);
  lines.push(`📦 Демонтаж (10%): ${fmtRub(demontazh)}`);
  lines.push(`🚗 Транспортные расходы: ${fmtRub(TRANSPORT)}`);
  lines.push("");
  lines.push(`✅ <b>ИТОГОВАЯ СТОИМОСТЬ: ${fmtRub(grandTotal)}</b>`);

  return {
    text: lines.join("\n"),
    decorTotal,
    montazh,
    demontazh,
    transport: TRANSPORT,
    grandTotal,
  };
}

export function downloadEstimateExcel(state: CalcState): void {
  const zones = buildZoneRows(state);
  const decorTotal = zones.reduce((s, z) => s + z.total, 0);
  const montazh = Math.round(decorTotal * MONTAZH_PCT);
  const demontazh = Math.round(decorTotal * DEMONTAZH_PCT);
  const grandTotal = decorTotal + montazh + demontazh + TRANSPORT;

  const today = new Date().toLocaleDateString("ru-RU");

  type WsRow = (string | number | { v: string | number; t: string; s?: object })[];
  const wsData: WsRow[] = [];

  // Title block
  wsData.push(["Ксения Климина — Свадебный декоратор, Уфа"]);
  wsData.push([`Смета оформления от ${today}`]);
  wsData.push([]);
  wsData.push(["Позиция", "Кол-во", "Цена за ед., ₽", "Сумма, ₽"]);

  for (const { zone, rows, total } of zones) {
    if (rows.length === 0) continue;

    // Zone header
    wsData.push([zone]);

    for (const row of rows) {
      wsData.push(["  " + String(row[0]), row[1], row[2], row[3]]);
    }

    // Zone subtotal
    wsData.push(["", "", `Итого: ${zone}`, total]);
    wsData.push([]);
  }

  // Decor total
  wsData.push([]);
  wsData.push(["", "", "ИТОГО за декор", decorTotal]);
  wsData.push([
    "",
    "",
    "Монтаж (20% от суммы декора)",
    montazh,
  ]);
  wsData.push([
    "",
    "",
    "Демонтаж (10% от суммы декора)",
    demontazh,
  ]);
  wsData.push(["", "", "Транспортные расходы", TRANSPORT]);
  wsData.push([]);
  wsData.push(["", "", "ИТОГОВАЯ СТОИМОСТЬ", grandTotal]);

  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Column widths
  ws["!cols"] = [
    { wch: 55 },
    { wch: 10 },
    { wch: 32 },
    { wch: 16 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Смета");

  XLSX.writeFile(wb, "smeta-dekor-klimina.xlsx");
}

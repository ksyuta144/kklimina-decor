import { Router, type IRouter, type Request, type Response } from "express";
import { generateExcelBuffer, type EstimateData } from "../lib/generateExcel";

const router: IRouter = Router();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || "";

const ZONE_LABELS: Record<string, string> = {
  presidium: "Президиум (стол молодых)",
  ceremony: "Выездная церемония",
  guestTables: "Столы гостей",
  photoZone: "Фотозона",
  welcome: "Велком зона",
  ceilings: "Потолки",
  furniture: "Аренда мебели",
};

async function sendTelegramMessage(text: string): Promise<boolean> {
  if (!BOT_TOKEN || !CHAT_ID) return false;
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML" }),
  });
  return res.ok;
}

async function sendTelegramDocument(
  fileBuffer: Buffer,
  filename: string,
  caption: string,
): Promise<boolean> {
  if (!BOT_TOKEN || !CHAT_ID) return false;

  const boundary = "----FormBoundary" + Math.random().toString(36).slice(2);
  const parts: Buffer[] = [];

  const addField = (name: string, value: string) => {
    parts.push(
      Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`),
    );
  };

  addField("chat_id", CHAT_ID);
  addField("caption", caption);
  addField("parse_mode", "HTML");

  const mimeType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  parts.push(
    Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="document"; filename="${filename}"\r\nContent-Type: ${mimeType}\r\n\r\n`,
    ),
  );
  parts.push(fileBuffer);
  parts.push(Buffer.from(`\r\n--${boundary}--\r\n`));

  const body = Buffer.concat(parts);
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendDocument`, {
    method: "POST",
    headers: { "Content-Type": `multipart/form-data; boundary=${boundary}` },
    body,
  });
  return res.ok;
}

router.post("/lead", async (req: Request, res: Response) => {
  try {
    const {
      name,
      contact,
      source,
      estimateText,
      grandTotal,
      weddingDate,
      venue,
      guestCount,
      decorZones,
      budget,
      comment,
      estimate,
      estimateData,
    } = req.body || {};

    let message: string;

    if (source === "calculator" && estimateText) {
      const fmt = (n: number) => n.toLocaleString("ru-RU") + " ₽";
      message =
        `🌸 <b>Смета из калькулятора!</b>\n\n` +
        `👤 <b>Имя:</b> ${name || "—"}\n` +
        `📞 <b>Контакт:</b> ${contact || "—"}\n` +
        (grandTotal ? `\n💰 <b>Итоговая сумма: ${fmt(Number(grandTotal))}</b>\n` : "") +
        `\n📋 <b>Состав сметы:</b>` +
        `\n${estimateText}`;
    } else {
      const zonesText =
        decorZones && decorZones.length > 0 ? decorZones.join(", ") : "не указаны";

      let estimateSuffix = "";
      if (estimate && estimate.activeZones) {
        const activeZoneNames = Object.keys(estimate.activeZones)
          .filter((k) => estimate.activeZones[k])
          .map((k) => `  • ${ZONE_LABELS[k] || k}`)
          .join("\n");
        if (activeZoneNames) {
          estimateSuffix = `\n\n📋 <b>Зоны из калькулятора:</b>\n${activeZoneNames}`;
        }
      }

      message =
        `🌸 <b>Новая заявка!</b>\n\n` +
        `👤 <b>Имя:</b> ${name || "—"}\n` +
        `📞 <b>Контакт:</b> ${contact || "—"}\n` +
        `📅 <b>Дата свадьбы:</b> ${weddingDate || "—"}\n` +
        `🏛 <b>Площадка:</b> ${venue || "—"}\n` +
        `👥 <b>Гостей:</b> ${guestCount || "—"}\n` +
        `🎀 <b>Зоны декора:</b> ${zonesText}\n` +
        `💳 <b>Бюджет:</b> ${budget || "—"}\n` +
        `💬 <b>Комментарий:</b> ${comment || "—"}` +
        estimateSuffix;
    }

    // Try to generate and send Excel if estimateData is provided
    const hasEstimate = estimateData && Array.isArray(estimateData.zones) && estimateData.zones.length > 0;

    if (hasEstimate) {
      const excelData: EstimateData = {
        ...estimateData,
        clientName: name,
        clientPhone: contact,
        date: new Date().toLocaleDateString("ru-RU"),
      };

      try {
        const buffer = await generateExcelBuffer(excelData);
        const caption = `📊 Смета: ${name || "клиент"} · ${weddingDate || new Date().toLocaleDateString("ru-RU")}`;
        await sendTelegramDocument(buffer, "smeta-dekor-klimina.xlsx", caption);
      } catch (excelErr) {
        req.log.warn({ excelErr }, "Failed to generate/send Excel, sending text only");
      }

      await sendTelegramMessage(message);
    } else {
      await sendTelegramMessage(message);
    }

    req.log.info({ contact, source: source || "form" }, "Lead submitted");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Error sending lead");
    res.status(500).json({ error: "Ошибка отправки заявки" });
  }
});

export default router;

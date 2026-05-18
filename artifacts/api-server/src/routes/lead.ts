import { Router, type IRouter, type Request, type Response } from "express";

const router: IRouter = Router();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || "";

const ZONE_LABELS: Record<string, string> = {
  presidium: "Президиум",
  ceremony: "Выездная церемония",
  guestTables: "Столы гостей",
  photoZone: "Фотозона",
  welcome: "Велком зона",
  ceilings: "Потолки",
  furniture: "Аренда мебели",
};

function fmt(n: number): string {
  return n.toLocaleString("ru-RU") + " ₽";
}

async function sendTelegramMessage(text: string): Promise<boolean> {
  if (!BOT_TOKEN || !CHAT_ID) return false;
  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
      parse_mode: "HTML",
    }),
  });
  return res.ok;
}

async function sendTelegramDocument(
  pdfBase64: string,
  caption: string,
  filename: string,
): Promise<boolean> {
  if (!BOT_TOKEN || !CHAT_ID) return false;

  const boundary = "----FormBoundary" + Math.random().toString(36).slice(2);
  const pdfBuffer = Buffer.from(pdfBase64, "base64");

  const parts: Buffer[] = [];
  const addField = (name: string, value: string) => {
    parts.push(
      Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`,
      ),
    );
  };

  addField("chat_id", CHAT_ID);
  addField("caption", caption);
  addField("parse_mode", "HTML");

  parts.push(
    Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="document"; filename="${filename}"\r\nContent-Type: application/pdf\r\n\r\n`,
    ),
  );
  parts.push(pdfBuffer);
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
    const { name, contact, weddingDate, venue, guestCount, decorZones, budget, comment, estimate } =
      req.body || {};

    const zonesText =
      decorZones && decorZones.length > 0 ? decorZones.join(", ") : "не указаны";

    let estimateText = "";
    if (estimate && estimate.grandTotal > 0) {
      const activeLines = Object.keys(estimate.activeZones || {})
        .filter((k) => estimate.activeZones[k])
        .map((k) => {
          const val = estimate.subtotals?.[k] || 0;
          return `  • ${ZONE_LABELS[k] || k}: ${fmt(val)}`;
        })
        .join("\n");

      estimateText = `\n\n💰 <b>Предварительный расчёт из калькулятора:</b>\n${activeLines}\n  <b>Итого: ${fmt(estimate.grandTotal)}</b>`;
    }

    const message =
      `🌸 <b>Новая заявка!</b>\n\n` +
      `👤 <b>Имя:</b> ${name || "—"}\n` +
      `📞 <b>Контакт:</b> ${contact || "—"}\n` +
      `📅 <b>Дата свадьбы:</b> ${weddingDate || "—"}\n` +
      `🏛 <b>Площадка:</b> ${venue || "—"}\n` +
      `👥 <b>Гостей:</b> ${guestCount || "—"}\n` +
      `🎀 <b>Зоны декора:</b> ${zonesText}\n` +
      `💳 <b>Бюджет:</b> ${budget || "—"}\n` +
      `💬 <b>Комментарий:</b> ${comment || "—"}` +
      estimateText;

    const hasPdf = estimate && estimate.pdfBase64 && estimate.grandTotal > 0;

    if (hasPdf) {
      const caption = `📋 Смета для ${name || "клиента"} · ${weddingDate || "дата не указана"}`;
      await sendTelegramDocument(estimate.pdfBase64, caption, "smeta-dekor.pdf");
      await sendTelegramMessage(message);
    } else {
      await sendTelegramMessage(message);
    }

    req.log.info({ contact }, "Lead submitted");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Error sending lead");
    res.status(500).json({ error: "Ошибка отправки заявки" });
  }
});

export default router;

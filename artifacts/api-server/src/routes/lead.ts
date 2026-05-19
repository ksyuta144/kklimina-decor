import { Router, type IRouter, type Request, type Response } from "express";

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
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
      parse_mode: "HTML",
    }),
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
    } = req.body || {};

    let message: string;

    if (source === "calculator" && estimateText) {
      // Quick send from calculator — only name + phone + full estimate breakdown
      const fmt = (n: number) => n.toLocaleString("ru-RU") + " ₽";
      message =
        `🌸 <b>Смета из калькулятора!</b>\n\n` +
        `👤 <b>Имя:</b> ${name || "—"}\n` +
        `📞 <b>Контакт:</b> ${contact || "—"}\n` +
        (grandTotal ? `\n💰 <b>Итоговая сумма: ${fmt(Number(grandTotal))}</b>\n` : "") +
        `\n📋 <b>Состав сметы:</b>` +
        `\n${estimateText}`;
    } else {
      // Full form submission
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

    await sendTelegramMessage(message);

    req.log.info({ contact, source: source || "form" }, "Lead submitted");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Error sending lead");
    res.status(500).json({ error: "Ошибка отправки заявки" });
  }
});

export default router;

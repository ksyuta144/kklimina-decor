import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/lead", async (req, res) => {
  try {
    const data = req.body;

    const text = `
Новая заявка с сайта

Источник: ${data.source || "-"}
Имя: ${data.name || "-"}
Контакт: ${data.contact || "-"}

Смета:
${data.estimateText || "-"}

Итого: ${data.grandTotal || "-"}
`;

    const tgRes = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    });

    const tgData = await tgRes.json();
    console.log("Telegram response:", tgData);

    if (!tgData.ok) {
      return res.status(500).json({ error: tgData.description });
    }

    res.json({ success: true });
  } catch (e) {
    console.error("SERVER ERROR:", e);
    res.status(500).json({ error: "server error" });
  }
});

app.get("/", (req, res) => {
  res.send("Bot server works");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server started on", PORT));

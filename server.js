const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/lead", async (req, res) => {
  try {
    const data = req.body;

    const text = `
Новая заявка с сайта

Имя: ${data.name || "-"}
Контакт: ${data.contact || "-"}

Смета:
${data.estimateText || "-"}
`;

    await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: process.env.CHAT_ID,
        text,
      }),
    });

    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "error" });
  }
});

app.get("/", (req, res) => {
  res.send("Bot server works");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started");
});

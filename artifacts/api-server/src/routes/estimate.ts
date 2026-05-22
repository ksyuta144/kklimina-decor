import { Router, type IRouter, type Request, type Response } from "express";
import { generateExcelBuffer, type EstimateData } from "../lib/generateExcel";

const router: IRouter = Router();

router.post("/estimate/excel", async (req: Request, res: Response) => {
  try {
    const data = req.body as EstimateData;
    if (!data || !Array.isArray(data.zones)) {
      res.status(400).json({ error: "Invalid estimate data" });
      return;
    }

    const buffer = await generateExcelBuffer(data);

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="smeta-dekor-klimina.xlsx"');
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
  } catch (err) {
    req.log.error({ err }, "Error generating Excel");
    res.status(500).json({ error: "Ошибка генерации файла" });
  }
});

export default router;

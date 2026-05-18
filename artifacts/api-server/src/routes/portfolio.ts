import { Router, type IRouter, type Request, type Response } from "express";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const router: IRouter = Router();

const DATA_DIR = join(process.cwd(), "data");
const PORTFOLIO_FILE = join(DATA_DIR, "portfolio.json");

interface PortfolioPhoto {
  id: string;
  objectPath: string;
  category: string;
  createdAt: string;
}

function loadPhotos(): PortfolioPhoto[] {
  try {
    if (!existsSync(PORTFOLIO_FILE)) return [];
    return JSON.parse(readFileSync(PORTFOLIO_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function savePhotos(photos: PortfolioPhoto[]): void {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(PORTFOLIO_FILE, JSON.stringify(photos, null, 2));
}

const ADMIN_PIN = process.env.ADMIN_PIN || "1234";

router.get("/portfolio", (_req: Request, res: Response) => {
  const photos = loadPhotos();
  res.json({ photos });
});

router.post("/portfolio", (req: Request, res: Response) => {
  const { objectPath, category, adminPin } = req.body || {};
  if (!adminPin || adminPin !== ADMIN_PIN) {
    res.status(401).json({ error: "Неверный PIN-код" });
    return;
  }
  if (!objectPath || !category) {
    res.status(400).json({ error: "Необходимо указать objectPath и category" });
    return;
  }
  const photos = loadPhotos();
  const newPhoto: PortfolioPhoto = {
    id: Math.random().toString(36).slice(2),
    objectPath: String(objectPath),
    category: String(category),
    createdAt: new Date().toISOString(),
  };
  photos.push(newPhoto);
  savePhotos(photos);
  req.log.info({ id: newPhoto.id }, "Portfolio photo added");
  res.json(newPhoto);
});

router.delete("/portfolio/:id", (req: Request, res: Response) => {
  const { adminPin } = req.body || {};
  if (!adminPin || adminPin !== ADMIN_PIN) {
    res.status(401).json({ error: "Неверный PIN-код" });
    return;
  }
  const photos = loadPhotos();
  const idx = photos.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Фото не найдено" });
    return;
  }
  photos.splice(idx, 1);
  savePhotos(photos);
  res.json({ success: true });
});

export default router;

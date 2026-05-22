import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lock, X, Trash2, ImagePlus, Upload } from "lucide-react";
import { Link } from "wouter";

const CATEGORIES = [
  "Президиум", "Флористика", "Церемония", "Велком зона", "Столы гостей", "Потолочный декор"
];

const PLACEHOLDER_GRADIENTS = [
  "from-[#1a0a10] via-[#3d1a28] to-[#5a1535]",
  "from-[#0d0a12] via-[#2a1540] to-[#401a55]",
  "from-[#120a0a] via-[#3d1020] to-[#5e1530]",
  "from-[#0a0a0a] via-[#2a1520] to-[#451835]",
  "from-[#10080d] via-[#381225] to-[#52173a]",
  "from-[#0d0810] via-[#2e1238] to-[#4a1850]",
];

interface PortfolioPhoto {
  id: string;
  objectPath: string;
  category: string;
  createdAt: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function PortfolioPage() {
  const [photos, setPhotos] = useState<PortfolioPhoto[]>([]);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminPin, setAdminPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [pinVerified, setPinVerified] = useState(false);
  const [uploadCategory, setUploadCategory] = useState(CATEGORIES[0]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const titleClickCount = useRef(0);
  const titleClickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchPhotos = useCallback(async () => {
    try {
      const res = await fetch("/api/portfolio");
      if (res.ok) {
        const data = await res.json();
        setPhotos(data.photos || []);
      }
    } catch {}
  }, []);

  useEffect(() => { fetchPhotos(); }, [fetchPhotos]);

  const handleTitleClick = () => {
    titleClickCount.current += 1;
    if (titleClickTimer.current) clearTimeout(titleClickTimer.current);
    titleClickTimer.current = setTimeout(() => { titleClickCount.current = 0; }, 2000);
    if (titleClickCount.current >= 5) {
      titleClickCount.current = 0;
      setAdminOpen(true);
    }
  };

  const handlePinSubmit = async () => {
    setPinError("");
    const res = await fetch("/api/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ objectPath: "_ping", category: "_ping", adminPin }),
    });
    if (res.status === 401) {
      setPinError("Неверный PIN-код");
    } else {
      setPinVerified(true);
      fetchPhotos();
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Выберите файл изображения (JPG, PNG, WebP)");
      return;
    }
    setUploading(true);
    setUploadError(null);
    setUploadProgress("Запрашиваем ссылку для загрузки...");
    try {
      const urlRes = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!urlRes.ok) throw new Error("Не удалось получить ссылку для загрузки");
      const { uploadURL, objectPath } = await urlRes.json();
      setUploadProgress("Загружаем фото...");
      const putRes = await fetch(uploadURL, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!putRes.ok) throw new Error("Ошибка при загрузке файла");
      setUploadProgress("Сохраняем в портфолио...");
      const addRes = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objectPath, category: uploadCategory, adminPin }),
      });
      if (!addRes.ok) throw new Error("Не удалось сохранить фото");
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      await fetchPhotos();
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Ошибка загрузки");
      setUploadProgress(null);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      await fetch(`/api/portfolio/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminPin }),
      });
      await fetchPhotos();
    } finally {
      setDeleting(null);
    }
  };

  const displayPhotos = photos.length > 0 ? photos : null;

  return (
    <div className="min-h-screen py-20 px-6 flex flex-col">
      <div className="container mx-auto max-w-4xl flex-1">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center mb-10"
        >
          <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Работы</p>
          <h2
            className="font-serif text-4xl md:text-5xl text-foreground cursor-default select-none"
            onClick={handleTitleClick}
          >
            Портфолио
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mt-4" />
        </motion.div>

        {/* Admin Panel */}
        <AnimatePresence>
          {adminOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="mb-8 border border-primary/20 rounded-2xl bg-card p-6 max-w-md mx-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock className="w-4 h-4 text-primary" />
                  <span>Управление портфолио</span>
                </div>
                <button onClick={() => { setAdminOpen(false); setPinVerified(false); setAdminPin(""); }} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
              {!pinVerified ? (
                <div className="space-y-3">
                  <Input
                    type="password"
                    placeholder="PIN-код"
                    value={adminPin}
                    onChange={(e) => setAdminPin(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handlePinSubmit()}
                  />
                  {pinError && <p className="text-xs text-destructive">{pinError}</p>}
                  <Button size="sm" className="w-full" onClick={handlePinSubmit}>Войти</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-primary">Доступ открыт</p>
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Категория</label>
                    <Select value={uploadCategory} onValueChange={setUploadCategory}>
                      <SelectTrigger className="h-9 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={uploading} />
                    <Button size="sm" className="w-full gap-2" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                      <ImagePlus className="w-4 h-4" />
                      {uploading ? "Загружается..." : "Выбрать фото"}
                    </Button>
                  </div>
                  {uploadProgress && <p className="text-xs text-muted-foreground animate-pulse">{uploadProgress}</p>}
                  {uploadError && <p className="text-xs text-destructive">{uploadError}</p>}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {displayPhotos
            ? displayPhotos.map((photo) => (
                <motion.div key={photo.id} variants={fadeUp} className="group cursor-pointer relative">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-card relative transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-primary/10">
                    <img src={`/api/storage${photo.objectPath}`} alt={photo.category} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    {pinVerified && (
                      <button
                        onClick={() => handleDelete(photo.id)}
                        disabled={deleting === photo.id}
                        className="absolute top-2 right-2 w-7 h-7 bg-black/60 hover:bg-destructive/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-white" />
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-sm font-medium text-muted-foreground text-center tracking-wide">{photo.category}</p>
                </motion.div>
              ))
            : PLACEHOLDER_GRADIENTS.map((gradient, i) => (
                <motion.div key={i} variants={fadeUp} className="group cursor-pointer">
                  <div className={`aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br ${gradient} relative transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-primary/10`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-medium text-muted-foreground text-center tracking-wide">
                    {CATEGORIES[i] || "Портфолио"}
                  </p>
                </motion.div>
              ))
          }
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-16 flex flex-col gap-3 max-w-sm mx-auto"
        >
          <Link href="/request">
            <button className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-wide uppercase hover:border-muted-foreground/40 transition-all duration-200">
              Оставить заявку
            </button>
          </Link>
          <Link href="/calculator">
            <button className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide uppercase hover:bg-primary/85 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20">
              Рассчитать стоимость декора
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

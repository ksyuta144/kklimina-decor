import { useState, useRef, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Heart, Upload, X, Lock, Trash2, ImagePlus, Send } from "lucide-react";
import { Link } from "wouter";
import { buildEstimateData, type CalcState } from "@/lib/generateExcel";

const formSchema = z.object({
  name: z.string().min(2, "Введите ваше имя"),
  weddingDate: z.string().min(1, "Укажите дату"),
  venue: z.string().optional(),
  guestCount: z.coerce.number().optional().or(z.literal("")),
  decorZones: z.array(z.string()).optional(),
  budget: z.string().optional(),
  contact: z.string().min(5, "Укажите контакт для связи"),
  comment: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const ZONES = [
  "Президиум", "Выездная церемония", "Столы гостей",
  "Фотозона", "Велком зона", "Потолки", "Мебель"
];

const BUDGETS = [
  "до 50 000 ₽", "50 000 – 100 000 ₽", "100 000 – 200 000 ₽", "от 200 000 ₽", "Ещё не определились"
];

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

export default function PortfolioSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);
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
    } catch {
    }
  }, []);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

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

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      weddingDate: "",
      venue: "",
      guestCount: undefined,
      decorZones: [],
      budget: "",
      contact: "",
      comment: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      let estimate = null;
      let estimateData = null;
      try {
        const stored = sessionStorage.getItem("estimateData");
        if (stored) {
          const calcState = JSON.parse(stored) as CalcState;
          estimate = calcState;
          estimateData = buildEstimateData(calcState);
        }
      } catch {}

      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, estimate, estimateData }),
      });

      sessionStorage.removeItem("estimateData");
      setSubmitted(true);
    } catch {
      setSubmitError("Не удалось отправить заявку. Попробуйте ещё раз или напишите напрямую.");
    } finally {
      setSubmitting(false);
    }
  };

  const displayPhotos = photos.length > 0 ? photos : null;

  return (
    <div className="py-20 px-6">
      <div className="container mx-auto max-w-4xl space-y-24">

        {/* About */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-block mb-6">
            <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Обо мне</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Ксения Климина</h2>
            <div className="w-16 h-px bg-primary mx-auto mt-4" />
          </div>
          <div className="space-y-5 text-muted-foreground leading-relaxed text-base text-left md:text-center">
            <p>
              Привет! Меня зовут Ксения Климина — декоратор из Уфы. Люблю свадьбы, в которых каждая деталь несёт смысл и рассказывает историю о Вас.
            </p>
            <p>
              Мой подход — это слушать, понимать и предлагать то, что вам подойдет. Люблю узнавать вашу историю любви и вносить это лёгкими акцентами в декор, как ненавязчивый намёк.
            </p>
            <p className="font-serif text-lg italic text-foreground/80">
              Я работаю в различных стилях: от классической свадьбы до смелых идей со шкафами и бочками. Ценю необычные сочетания и нестандартные решения, которые приятно удивят Вас и Ваших гостей.
            </p>
          </div>
        </motion.section>

        {/* Portfolio */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        >
          <div className="text-center mb-10">
            <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Работы</p>
            <h2
              className="font-serif text-4xl md:text-5xl text-foreground cursor-default select-none"
              onClick={handleTitleClick}
              title=""
            >
              Портфолио
            </h2>
            <div className="w-16 h-px bg-primary mx-auto mt-4" />
          </div>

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
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileUpload}
                        disabled={uploading}
                      />
                      <Button
                        size="sm"
                        className="w-full gap-2"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                      >
                        <ImagePlus className="w-4 h-4" />
                        {uploading ? "Загружается..." : "Выбрать фото"}
                      </Button>
                    </div>
                    {uploadProgress && (
                      <p className="text-xs text-muted-foreground animate-pulse">{uploadProgress}</p>
                    )}
                    {uploadError && (
                      <p className="text-xs text-destructive">{uploadError}</p>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {displayPhotos
              ? displayPhotos.map((photo) => (
                  <motion.div key={photo.id} variants={fadeUp} className="group cursor-pointer relative">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-card relative transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-primary/10">
                      <img
                        src={`/api/storage${photo.objectPath}`}
                        alt={photo.category}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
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
          </div>
        </motion.section>

        {/* Request Form */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="max-w-xl mx-auto"
        >
          <div className="text-center mb-10">
            <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Связаться</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Оставить заявку</h2>
            <div className="w-16 h-px bg-primary mx-auto mt-4" />
          </div>

          <Card className="border-card-border shadow-2xl bg-card">
            <CardContent className="p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-primary/30">
                    <Heart className="w-8 h-8 text-primary fill-primary" />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground">Спасибо!</h3>
                  <p className="text-muted-foreground">Ксения свяжется с вами в течение 24 часов.</p>
                  <Button variant="outline" className="mt-8" onClick={() => setSubmitted(false)}>
                    Отправить ещё одну заявку
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ваше имя *</FormLabel>
                            <FormControl>
                              <Input placeholder="Анна" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="contact"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Телефон или мессенджер *</FormLabel>
                            <FormControl>
                              <Input placeholder="+7 (996) 000-00-00" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="weddingDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Дата свадьбы *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="guestCount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Количество гостей</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="venue"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Площадка / место проведения</FormLabel>
                          <FormControl>
                            <Input placeholder="Название ресторана или базы отдыха" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ориентировочный бюджет</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Выберите бюджет" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {BUDGETS.map((b) => (
                                <SelectItem key={b} value={b}>{b}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="decorZones"
                      render={() => (
                        <FormItem>
                          <div className="mb-3">
                            <FormLabel>Интересующие зоны декора</FormLabel>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            {ZONES.map((zone) => (
                              <FormField
                                key={zone}
                                control={form.control}
                                name="decorZones"
                                render={({ field }) => (
                                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(zone)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...(field.value || []), zone])
                                            : field.onChange(field.value?.filter((v) => v !== zone));
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal cursor-pointer text-sm text-muted-foreground">
                                      {zone}
                                    </FormLabel>
                                  </FormItem>
                                )}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="comment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Комментарий / пожелания</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Расскажите о ваших пожеланиях, стиле или цвете свадьбы..."
                              className="min-h-[100px] resize-y"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex items-start gap-2.5 pt-1">
                      <Checkbox
                        id="consent-form"
                        checked={consentGiven}
                        onCheckedChange={(v) => setConsentGiven(!!v)}
                        className="mt-0.5 shrink-0"
                      />
                      <label htmlFor="consent-form" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                        Я согласен(а) с{" "}
                        <Link href="/privacy">
                          <span className="text-primary underline underline-offset-2 hover:text-primary/80">
                            политикой конфиденциальности
                          </span>
                        </Link>{" "}
                        и даю согласие на обработку персональных данных
                      </label>
                    </div>

                    {submitError && (
                      <p className="text-sm text-destructive text-center">{submitError}</p>
                    )}
                    <Button type="submit" disabled={submitting || !consentGiven} className="w-full py-6 text-base font-semibold rounded-xl tracking-wide gap-2" data-testid="button-submit-request">
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                          Отправляем...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> Отправить заявку
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}

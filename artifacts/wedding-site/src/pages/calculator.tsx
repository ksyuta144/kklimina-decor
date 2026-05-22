import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { PRICES } from "@/config/prices";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Minus, Plus, RefreshCw, ArrowDown, Send, CheckCircle2 } from "lucide-react";
import { SiTelegram } from "react-icons/si";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { buildTelegramEstimate, buildEstimateData, type CalcState } from "@/lib/generateExcel";

const fmt = (n: number) => n.toLocaleString("ru-RU") + " \u20BD";

function Stepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="h-7 w-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors disabled:opacity-30"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value <= 0}
        data-testid="stepper-minus"
      >
        <Minus size={12} />
      </button>
      <span className="w-6 text-center text-sm font-medium tabular-nums">{value}</span>
      <button
        type="button"
        className="h-7 w-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
        onClick={() => onChange(value + 1)}
        data-testid="stepper-plus"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}

function Row({ label, price, value, onChange }: { label: string; price: number; value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="ml-2 text-xs text-muted-foreground/60">{fmt(price)}/шт</span>
      </div>
      <Stepper value={value} onChange={onChange} />
    </div>
  );
}

function SectionHeader({ zone, zoneKey, activeZones, onToggle, label }: {
  zone: string; zoneKey: string; activeZones: Record<string, boolean>;
  onToggle: (k: string, v: boolean) => void; label: string;
}) {
  return (
    <div className="flex items-center gap-3 py-4 px-5">
      <Checkbox
        id={`zone-${zoneKey}`}
        checked={activeZones[zoneKey] || false}
        onCheckedChange={(c) => onToggle(zoneKey, !!c)}
        data-testid={`checkbox-zone-${zoneKey}`}
      />
      <Label htmlFor={`zone-${zone}`} className="text-base font-serif font-medium cursor-pointer text-foreground">{label}</Label>
    </div>
  );
}

export default function CalculatorSection() {
  const [activeZones, setActiveZones] = useState<Record<string, boolean>>({});

  // --- Presidium ---
  const [presBackdrop, setPresBackdrop] = useState("none");
  const [presArches, setPresArches] = useState(0);
  const [presColumns, setPresColumns] = useState(0);
  const [presHalfArches, setPresHalfArches] = useState(0);
  const [presTable, setPresTable] = useState("none");
  const [presLive, setPresLive] = useState(0);
  const [presArt, setPresArt] = useState(0);
  const [presNatCandles, setPresNatCandles] = useState(0);
  const [presElecCandles, setPresElecCandles] = useState(0);

  // --- Ceremony ---
  const [cerPodium, setCerPodium] = useState("none");
  const [cerBackdrop, setCerBackdrop] = useState("none");
  const [cerArches, setCerArches] = useState(0);
  const [cerColumns, setCerColumns] = useState(0);
  const [cerHalfArches, setCerHalfArches] = useState(0);
  const [cerLive, setCerLive] = useState(0);
  const [cerArt, setCerArt] = useState(0);
  const [cerCarpetType, setCerCarpetType] = useState("none");
  const [cerCarpetLen, setCerCarpetLen] = useState<number>(0);

  // --- Guest Tables ---
  const [gtTablecloths, setGtTablecloths] = useState(0);
  const [gtNapkins, setGtNapkins] = useState(0);
  const [gtLive, setGtLive] = useState(0);
  const [gtArt, setGtArt] = useState(0);
  const [gtNatCandles, setGtNatCandles] = useState(0);
  const [gtElecCandles, setGtElecCandles] = useState(0);

  // --- Photo Zone ---
  const [photoBackdrop, setPhotoBackdrop] = useState("none");
  const [photoArchSets, setPhotoArchSets] = useState(0);
  const [photoLive, setPhotoLive] = useState(0);
  const [photoArt, setPhotoArt] = useState(0);

  // --- Welcome Zone ---
  const [welElements, setWelElements] = useState<string[]>([]);
  const [welSeating, setWelSeating] = useState(false);
  const [welTablecloths, setWelTablecloths] = useState(0);
  const [welLive, setWelLive] = useState(0);
  const [welArt, setWelArt] = useState(0);

  // --- Ceilings ---
  const [ceilWidth, setCeilWidth] = useState<number>(0);
  const [ceilLength, setCeilLength] = useState<number>(0);
  const [ceilTreatment, setCeilTreatment] = useState("none");
  const [ceilChandeliers, setCeilChandeliers] = useState(0);

  // --- Furniture ---
  const [furChairs, setFurChairs] = useState(0);
  const [furSofas, setFurSofas] = useState(0);
  const [furCarpets, setFurCarpets] = useState(0);
  const [furArmchairs, setFurArmchairs] = useState(0);
  const [furLamps, setFurLamps] = useState(0);
  const [furTables, setFurTables] = useState(0);

  // --- Quick send dialog ---
  const [dialogOpen, setDialogOpen] = useState(false);
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickConsent, setQuickConsent] = useState(false);
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const [quickError, setQuickError] = useState("");

  const toggle = (k: string, v: boolean) => setActiveZones(p => ({ ...p, [k]: v }));

  const resetAll = () => {
    setActiveZones({});
    setPresBackdrop("none"); setPresArches(0); setPresColumns(0); setPresHalfArches(0);
    setPresTable("none"); setPresLive(0); setPresArt(0); setPresNatCandles(0); setPresElecCandles(0);
    setCerPodium("none"); setCerBackdrop("none"); setCerArches(0); setCerColumns(0); setCerHalfArches(0);
    setCerLive(0); setCerArt(0); setCerCarpetType("none"); setCerCarpetLen(0);
    setGtTablecloths(0); setGtNapkins(0); setGtLive(0); setGtArt(0); setGtNatCandles(0); setGtElecCandles(0);
    setPhotoBackdrop("none"); setPhotoArchSets(0); setPhotoLive(0); setPhotoArt(0);
    setWelElements([]); setWelSeating(false); setWelTablecloths(0); setWelLive(0); setWelArt(0);
    setCeilWidth(0); setCeilLength(0); setCeilTreatment("none"); setCeilChandeliers(0);
    setFurChairs(0); setFurSofas(0); setFurCarpets(0); setFurArmchairs(0); setFurLamps(0); setFurTables(0);
  };

  // --- Calculations ---
  const calcPresidium = () => {
    if (!activeZones.presidium) return 0;
    let t = 0;
    if (presBackdrop !== "none") t += PRICES.presidium.backdrop[presBackdrop as keyof typeof PRICES.presidium.backdrop] || 0;
    t += presArches * PRICES.presidium.constructions.arch;
    t += presColumns * PRICES.presidium.constructions.column;
    t += presHalfArches * PRICES.presidium.constructions.halfArch;
    if (presTable !== "none") t += PRICES.presidium.table[presTable as keyof typeof PRICES.presidium.table] || 0;
    t += presLive * PRICES.presidium.flowers.live;
    t += presArt * PRICES.presidium.flowers.artificial;
    t += presNatCandles * PRICES.presidium.candles.natural;
    t += presElecCandles * PRICES.presidium.candles.electronic;
    return t;
  };

  const calcCeremony = () => {
    if (!activeZones.ceremony) return 0;
    let t = 0;
    if (cerPodium !== "none") t += PRICES.ceremony.podium[cerPodium as keyof typeof PRICES.ceremony.podium] || 0;
    if (cerBackdrop !== "none") t += PRICES.ceremony.backdrop[cerBackdrop as keyof typeof PRICES.ceremony.backdrop] || 0;
    t += cerArches * PRICES.ceremony.constructions.arch;
    t += cerColumns * PRICES.ceremony.constructions.column;
    t += cerHalfArches * PRICES.ceremony.constructions.halfArch;
    t += cerLive * PRICES.ceremony.flowers.live;
    t += cerArt * PRICES.ceremony.flowers.artificial;
    if (cerCarpetType !== "none") t += (PRICES.ceremony.carpet[cerCarpetType as keyof typeof PRICES.ceremony.carpet] || 0) * (cerCarpetLen || 0);
    return t;
  };

  const calcGuestTables = () => {
    if (!activeZones.guestTables) return 0;
    return gtTablecloths * PRICES.guestTables.tablecloth
      + gtNapkins * PRICES.guestTables.napkin
      + gtLive * PRICES.guestTables.flowers.live
      + gtArt * PRICES.guestTables.flowers.artificial
      + gtNatCandles * PRICES.guestTables.candles.natural
      + gtElecCandles * PRICES.guestTables.candles.electronic;
  };

  const calcPhotoZone = () => {
    if (!activeZones.photoZone) return 0;
    let t = 0;
    if (photoBackdrop !== "none") t += PRICES.photoZone.backdrop[photoBackdrop as keyof typeof PRICES.photoZone.backdrop] || 0;
    t += photoArchSets * PRICES.photoZone.archSet;
    t += photoLive * PRICES.photoZone.flowers.live;
    t += photoArt * PRICES.photoZone.flowers.artificial;
    return t;
  };

  const calcWelcome = () => {
    if (!activeZones.welcome) return 0;
    let t = 0;
    for (const el of welElements) {
      t += PRICES.welcomeZone.element[el as keyof typeof PRICES.welcomeZone.element] || 0;
    }
    if (welSeating) t += PRICES.welcomeZone.seatingChart;
    t += welTablecloths * PRICES.welcomeZone.buffet.tablecloth;
    t += welLive * PRICES.welcomeZone.buffet.liveFlowers;
    t += welArt * PRICES.welcomeZone.buffet.artFlowers;
    return t;
  };

  const calcCeilings = () => {
    if (!activeZones.ceilings) return 0;
    const area = (ceilWidth || 0) * (ceilLength || 0);
    let t = 0;
    if (ceilTreatment !== "none" && area > 0) {
      t += area * (PRICES.ceilings[ceilTreatment as keyof typeof PRICES.ceilings] as number || 0);
    }
    t += ceilChandeliers * PRICES.ceilings.chandelier;
    return t;
  };

  const calcFurniture = () => {
    if (!activeZones.furniture) return 0;
    return furChairs * PRICES.furniture.chair
      + furSofas * PRICES.furniture.sofa
      + furCarpets * PRICES.furniture.carpet
      + furArmchairs * PRICES.furniture.armchair
      + furLamps * PRICES.furniture.lamp
      + furTables * PRICES.furniture.coffeeTable;
  };

  const subtotals = {
    presidium: calcPresidium(),
    ceremony: calcCeremony(),
    guestTables: calcGuestTables(),
    photoZone: calcPhotoZone(),
    welcome: calcWelcome(),
    ceilings: calcCeilings(),
    furniture: calcFurniture(),
  };

  const grandTotal = Object.values(subtotals).reduce((a, b) => a + b, 0);
  const hasActive = Object.values(activeZones).some(Boolean);

  const getCalcState = (): CalcState => ({
    activeZones,
    presBackdrop, presArches, presColumns, presHalfArches,
    presTable, presLive, presArt, presNatCandles, presElecCandles,
    cerPodium, cerBackdrop, cerArches, cerColumns, cerHalfArches,
    cerLive, cerArt, cerCarpetType, cerCarpetLen,
    gtTablecloths, gtNapkins, gtLive, gtArt, gtNatCandles, gtElecCandles,
    photoBackdrop, photoArchSets, photoLive, photoArt,
    welElements, welSeating, welTablecloths, welLive, welArt,
    ceilWidth, ceilLength, ceilTreatment, ceilChandeliers,
    furChairs, furSofas, furCarpets, furArmchairs, furLamps, furTables,
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleQuickSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim()) return;
    setQuickSubmitting(true);
    setQuickError("");
    try {
      const state = getCalcState();
      const estimate = buildTelegramEstimate(state);
      const estimateData = buildEstimateData(state);
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quickName.trim(),
          contact: quickPhone.trim(),
          source: "calculator",
          estimateText: estimate.text,
          grandTotal: estimate.grandTotal,
          estimateData,
        }),
      });
      setQuickSubmitted(true);
    } catch {
      setQuickError("Не удалось отправить. Напишите напрямую.");
    } finally {
      setQuickSubmitting(false);
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
  };
  const cardVariant = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div ref={sectionRef} className="py-20 px-6 pb-36 md:pb-20">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Цены</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-3">Калькулятор декора</h2>
          <div className="w-16 h-px bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Предварительный расчёт стоимости оформления</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Zones */}
          <motion.div className="flex-1 space-y-4" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>

            {/* === PRESIDIUM === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="presidium" zoneKey="presidium" activeZones={activeZones} onToggle={toggle} label="Президиум (стол молодых)" />
                </CardHeader>
                {activeZones.presidium && (
                  <CardContent className="p-5 space-y-6 animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Задний фон</p>
                      <RadioGroup value={presBackdrop} onValueChange={setPresBackdrop} className="space-y-2">
                        <div className="flex items-center gap-2"><RadioGroupItem value="none" id="pb-none" /><Label htmlFor="pb-none" className="text-sm cursor-pointer">Нет</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="banner4x3" id="pb-ban" /><Label htmlFor="pb-ban" className="text-sm cursor-pointer">Баннер 4×3 — {fmt(PRICES.presidium.backdrop.banner4x3)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabric4x4" id="pb-fab" /><Label htmlFor="pb-fab" className="text-sm cursor-pointer">Ткань однотон в 1 слой 4×4 — {fmt(PRICES.presidium.backdrop.fabric4x4)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabricBanner" id="pb-fb" /><Label htmlFor="pb-fb" className="text-sm cursor-pointer">Ткань + баннер — {fmt(PRICES.presidium.backdrop.fabricBanner)}</Label></div>
                      </RadioGroup>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Доп. конструкции (металл / пластик / оргстекло)</p>
                      <div className="space-y-2">
                        <Row label="Арки" price={PRICES.presidium.constructions.arch} value={presArches} onChange={setPresArches} />
                        <Row label="Колонны" price={PRICES.presidium.constructions.column} value={presColumns} onChange={setPresColumns} />
                        <Row label="Полуарки" price={PRICES.presidium.constructions.halfArch} value={presHalfArches} onChange={setPresHalfArches} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Стол на президиум</p>
                      <RadioGroup value={presTable} onValueChange={setPresTable} className="space-y-2">
                        <div className="flex items-center gap-2"><RadioGroupItem value="none" id="pt-none" /><Label htmlFor="pt-none" className="text-sm cursor-pointer">Нет</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="designer" id="pt-des" /><Label htmlFor="pt-des" className="text-sm cursor-pointer">Дизайнерский стол — {fmt(PRICES.presidium.table.designer)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="velvetTablecloth" id="pt-vel" /><Label htmlFor="pt-vel" className="text-sm cursor-pointer">Бархатная скатерть — {fmt(PRICES.presidium.table.velvetTablecloth)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="doubleTablecloth" id="pt-dbl" /><Label htmlFor="pt-dbl" className="text-sm cursor-pointer">Скатерть двойная / с воланами / кружевом — {fmt(PRICES.presidium.table.doubleTablecloth)}</Label></div>
                      </RadioGroup>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs text-primary tracking-widest uppercase mb-3">Флористика</p>
                        <div className="space-y-2">
                          <Row label="Живые" price={PRICES.presidium.flowers.live} value={presLive} onChange={setPresLive} />
                          <Row label="Искусственные" price={PRICES.presidium.flowers.artificial} value={presArt} onChange={setPresArt} />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-primary tracking-widest uppercase mb-3">Свечи</p>
                        <div className="space-y-2">
                          <Row label="Натуральные в подставке" price={PRICES.presidium.candles.natural} value={presNatCandles} onChange={setPresNatCandles} />
                          <Row label="Электронные" price={PRICES.presidium.candles.electronic} value={presElecCandles} onChange={setPresElecCandles} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* === CEREMONY === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="ceremony" zoneKey="ceremony" activeZones={activeZones} onToggle={toggle} label="Выездная церемония" />
                </CardHeader>
                {activeZones.ceremony && (
                  <CardContent className="p-5 space-y-6 animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Подиум с покрытием</p>
                      <RadioGroup value={cerPodium} onValueChange={setCerPodium} className="space-y-2">
                        <div className="flex items-center gap-2"><RadioGroupItem value="none" id="cp-none" /><Label htmlFor="cp-none" className="text-sm cursor-pointer">Нет</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="round3m" id="cp-r3" /><Label htmlFor="cp-r3" className="text-sm cursor-pointer">Круглый d=3м — {fmt(PRICES.ceremony.podium.round3m)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="square3x3" id="cp-s3" /><Label htmlFor="cp-s3" className="text-sm cursor-pointer">Квадратный 3×3м — {fmt(PRICES.ceremony.podium.square3x3)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="rect3x6" id="cp-r36" /><Label htmlFor="cp-r36" className="text-sm cursor-pointer">Прямоугольный 3×6м — {fmt(PRICES.ceremony.podium.rect3x6)}</Label></div>
                      </RadioGroup>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Задний фон</p>
                      <RadioGroup value={cerBackdrop} onValueChange={setCerBackdrop} className="space-y-2">
                        <div className="flex items-center gap-2"><RadioGroupItem value="none" id="cb-none" /><Label htmlFor="cb-none" className="text-sm cursor-pointer">Нет</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabric" id="cb-fab" /><Label htmlFor="cb-fab" className="text-sm cursor-pointer">Ткань — {fmt(PRICES.ceremony.backdrop.fabric)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="banner" id="cb-ban" /><Label htmlFor="cb-ban" className="text-sm cursor-pointer">Баннер — {fmt(PRICES.ceremony.backdrop.banner)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabricBanner" id="cb-fb" /><Label htmlFor="cb-fb" className="text-sm cursor-pointer">Ткань + баннер — {fmt(PRICES.ceremony.backdrop.fabricBanner)}</Label></div>
                      </RadioGroup>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Доп. конструкции (металл / пластик / оргстекло)</p>
                      <div className="space-y-2">
                        <Row label="Арки" price={PRICES.ceremony.constructions.arch} value={cerArches} onChange={setCerArches} />
                        <Row label="Колонны" price={PRICES.ceremony.constructions.column} value={cerColumns} onChange={setCerColumns} />
                        <Row label="Полуарки" price={PRICES.ceremony.constructions.halfArch} value={cerHalfArches} onChange={setCerHalfArches} />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs text-primary tracking-widest uppercase mb-3">Флористика на выездной</p>
                        <div className="space-y-2">
                          <Row label="Живые" price={PRICES.ceremony.flowers.live} value={cerLive} onChange={setCerLive} />
                          <Row label="Искусственные" price={PRICES.ceremony.flowers.artificial} value={cerArt} onChange={setCerArt} />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-primary tracking-widest uppercase mb-3">Дорожка</p>
                        <RadioGroup value={cerCarpetType} onValueChange={setCerCarpetType} className="space-y-2 mb-3">
                          <div className="flex items-center gap-2"><RadioGroupItem value="none" id="cc-none" /><Label htmlFor="cc-none" className="text-sm cursor-pointer">Нет</Label></div>
                          <div className="flex items-center gap-2"><RadioGroupItem value="velvet" id="cc-vel" /><Label htmlFor="cc-vel" className="text-sm cursor-pointer">Ткань бархат — {fmt(PRICES.ceremony.carpet.velvet)}/м</Label></div>
                          <div className="flex items-center gap-2"><RadioGroupItem value="white" id="cc-wh" /><Label htmlFor="cc-wh" className="text-sm cursor-pointer">Белая дорожка — {fmt(PRICES.ceremony.carpet.white)}/м</Label></div>
                          <div className="flex items-center gap-2"><RadioGroupItem value="mirror" id="cc-mir" /><Label htmlFor="cc-mir" className="text-sm cursor-pointer">Зеркальный / чёрный ПВХ — {fmt(PRICES.ceremony.carpet.mirror)}/м</Label></div>
                        </RadioGroup>
                        {cerCarpetType !== "none" && (
                          <div className="space-y-1">
                            <Label className="text-xs text-muted-foreground">Длина дорожки (м)</Label>
                            <Input
                              type="number"
                              min="0"
                              value={cerCarpetLen || ""}
                              onChange={(e) => setCerCarpetLen(parseFloat(e.target.value) || 0)}
                              className="h-8 text-sm"
                              data-testid="input-carpet-length"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* === GUEST TABLES === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="guestTables" zoneKey="guestTables" activeZones={activeZones} onToggle={toggle} label="Столы гостей" />
                </CardHeader>
                {activeZones.guestTables && (
                  <CardContent className="p-5 grid sm:grid-cols-2 gap-6 animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Текстиль</p>
                      <div className="space-y-2">
                        <Row label="Скатерти бархатные" price={PRICES.guestTables.tablecloth} value={gtTablecloths} onChange={setGtTablecloths} />
                        <Row label="Салфетки" price={PRICES.guestTables.napkin} value={gtNapkins} onChange={setGtNapkins} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Флористика</p>
                      <div className="space-y-2">
                        <Row label="Живые" price={PRICES.guestTables.flowers.live} value={gtLive} onChange={setGtLive} />
                        <Row label="Искусственные" price={PRICES.guestTables.flowers.artificial} value={gtArt} onChange={setGtArt} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Свечи</p>
                      <div className="space-y-2">
                        <Row label="Натуральные в подставке" price={PRICES.guestTables.candles.natural} value={gtNatCandles} onChange={setGtNatCandles} />
                        <Row label="Электронные" price={PRICES.guestTables.candles.electronic} value={gtElecCandles} onChange={setGtElecCandles} />
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* === PHOTO ZONE === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="photoZone" zoneKey="photoZone" activeZones={activeZones} onToggle={toggle} label="Фотозона" />
                </CardHeader>
                {activeZones.photoZone && (
                  <CardContent className="p-5 space-y-6 animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Фон</p>
                      <RadioGroup value={photoBackdrop} onValueChange={setPhotoBackdrop} className="space-y-2">
                        <div className="flex items-center gap-2"><RadioGroupItem value="none" id="ph-none" /><Label htmlFor="ph-none" className="text-sm cursor-pointer">Нет</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabric" id="ph-fab" /><Label htmlFor="ph-fab" className="text-sm cursor-pointer">Ткань — {fmt(PRICES.photoZone.backdrop.fabric)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="banner" id="ph-ban" /><Label htmlFor="ph-ban" className="text-sm cursor-pointer">Баннер — {fmt(PRICES.photoZone.backdrop.banner)}</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabricBanner" id="ph-fb" /><Label htmlFor="ph-fb" className="text-sm cursor-pointer">Ткань + баннер — {fmt(PRICES.photoZone.backdrop.fabricBanner)}</Label></div>
                      </RadioGroup>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs text-primary tracking-widest uppercase mb-3">Конструкции</p>
                        <Row label="Арка + 2 колонны (комплект)" price={PRICES.photoZone.archSet} value={photoArchSets} onChange={setPhotoArchSets} />
                      </div>
                      <div>
                        <p className="text-xs text-primary tracking-widest uppercase mb-3">Флористика</p>
                        <div className="space-y-2">
                          <Row label="Живые" price={PRICES.photoZone.flowers.live} value={photoLive} onChange={setPhotoLive} />
                          <Row label="Искусственные" price={PRICES.photoZone.flowers.artificial} value={photoArt} onChange={setPhotoArt} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* === WELCOME ZONE === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="welcome" zoneKey="welcome" activeZones={activeZones} onToggle={toggle} label="Велком зона" />
                </CardHeader>
                {activeZones.welcome && (
                  <CardContent className="p-5 space-y-6 animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Приветственный элемент</p>
                      <div className="space-y-2">
                        {(["mirror", "poster", "sign", "fabricSign"] as const).map((key) => {
                          const labels: Record<string, string> = {
                            mirror: "Зеркало",
                            poster: "Плакат «Добро пожаловать» в цветах свадьбы",
                            sign: "Знак «Направление»",
                            fabricSign: "Ткань с индивидуальной надписью",
                          };
                          return (
                            <div key={key} className="flex items-center gap-2">
                              <Checkbox
                                id={`w-${key}`}
                                checked={welElements.includes(key)}
                                onCheckedChange={(c) =>
                                  setWelElements(c
                                    ? [...welElements, key]
                                    : welElements.filter((e) => e !== key))
                                }
                              />
                              <Label htmlFor={`w-${key}`} className="text-sm cursor-pointer">
                                {labels[key]} — {fmt(PRICES.welcomeZone.element[key])}
                              </Label>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox id="w-seat" checked={welSeating} onCheckedChange={(c) => setWelSeating(!!c)} />
                      <Label htmlFor="w-seat" className="text-sm cursor-pointer">
                        План рассадки стандарт — {fmt(PRICES.welcomeZone.seatingChart)}
                      </Label>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Оформление фуршета</p>
                      <div className="space-y-2">
                        <Row label="Скатерти" price={PRICES.welcomeZone.buffet.tablecloth} value={welTablecloths} onChange={setWelTablecloths} />
                        <Row label="Флористика живая" price={PRICES.welcomeZone.buffet.liveFlowers} value={welLive} onChange={setWelLive} />
                        <Row label="Флористика искусственная" price={PRICES.welcomeZone.buffet.artFlowers} value={welArt} onChange={setWelArt} />
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* === CEILINGS === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="ceilings" zoneKey="ceilings" activeZones={activeZones} onToggle={toggle} label="Потолки" />
                </CardHeader>
                {activeZones.ceilings && (
                  <CardContent className="p-5 space-y-6 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Ширина зала (м)</Label>
                        <Input type="number" min="0" value={ceilWidth || ""} onChange={e => setCeilWidth(parseFloat(e.target.value) || 0)} data-testid="input-ceil-width" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Длина зала (м)</Label>
                        <Input type="number" min="0" value={ceilLength || ""} onChange={e => setCeilLength(parseFloat(e.target.value) || 0)} data-testid="input-ceil-length" />
                      </div>
                    </div>
                    {(ceilWidth > 0 && ceilLength > 0) && (
                      <p className="text-xs text-muted-foreground">Площадь: {(ceilWidth * ceilLength).toFixed(1)} м²</p>
                    )}
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Покрытие (за м²)</p>
                      <RadioGroup value={ceilTreatment} onValueChange={setCeilTreatment} className="space-y-2">
                        <div className="flex items-center gap-2"><RadioGroupItem value="none" id="c-none" /><Label htmlFor="c-none" className="text-sm cursor-pointer">Нет</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="fabric" id="c-fab" /><Label htmlFor="c-fab" className="text-sm cursor-pointer">Ткань — {fmt(PRICES.ceilings.fabric)}/м²</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="greenery" id="c-grn" /><Label htmlFor="c-grn" className="text-sm cursor-pointer">Зелень — {fmt(PRICES.ceilings.greenery)}/м²</Label></div>
                        <div className="flex items-center gap-2"><RadioGroupItem value="gauze" id="c-gaz" /><Label htmlFor="c-gaz" className="text-sm cursor-pointer">Кисея — {fmt(PRICES.ceilings.gauze)}/м²</Label></div>
                      </RadioGroup>
                    </div>
                    <div>
                      <p className="text-xs text-primary tracking-widest uppercase mb-3">Люстры</p>
                      <Row label="Люстра" price={PRICES.ceilings.chandelier} value={ceilChandeliers} onChange={setCeilChandeliers} />
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* === FURNITURE === */}
            <motion.div variants={cardVariant}>
              <Card className="border-card-border bg-card overflow-hidden">
                <CardHeader className="p-0 border-b border-card-border/50">
                  <SectionHeader zone="furniture" zoneKey="furniture" activeZones={activeZones} onToggle={toggle} label="Аренда мебели" />
                </CardHeader>
                {activeZones.furniture && (
                  <CardContent className="p-5 grid sm:grid-cols-2 gap-2 animate-in slide-in-from-top-2 duration-200">
                    <Row label="Стулья" price={PRICES.furniture.chair} value={furChairs} onChange={setFurChairs} />
                    <Row label="Диван" price={PRICES.furniture.sofa} value={furSofas} onChange={setFurSofas} />
                    <Row label="Ковёр" price={PRICES.furniture.carpet} value={furCarpets} onChange={setFurCarpets} />
                    <Row label="Кресло" price={PRICES.furniture.armchair} value={furArmchairs} onChange={setFurArmchairs} />
                    <Row label="Торшер / лампа" price={PRICES.furniture.lamp} value={furLamps} onChange={setFurLamps} />
                    <Row label="Кофейный столик" price={PRICES.furniture.coffeeTable} value={furTables} onChange={setFurTables} />
                  </CardContent>
                )}
              </Card>
            </motion.div>

          </motion.div>

          {/* === SUMMARY PANEL === */}
          <div className="lg:w-72">
            <div className="sticky top-4 space-y-4">
              <Card className="border-card-border bg-card shadow-xl">
                <CardHeader className="pb-3 border-b border-card-border/50">
                  <CardTitle className="font-serif text-lg">Ваша смета</CardTitle>
                </CardHeader>
                <CardContent className="p-5 space-y-3">
                  {!hasActive && (
                    <p className="text-xs text-muted-foreground italic text-center py-3">Выберите зоны для расчёта</p>
                  )}
                  <div className="space-y-2 text-sm">
                    {activeZones.presidium && <div className="flex justify-between"><span className="text-muted-foreground">Президиум</span><span className="font-medium">{fmt(subtotals.presidium)}</span></div>}
                    {activeZones.ceremony && <div className="flex justify-between"><span className="text-muted-foreground">Церемония</span><span className="font-medium">{fmt(subtotals.ceremony)}</span></div>}
                    {activeZones.guestTables && <div className="flex justify-between"><span className="text-muted-foreground">Столы гостей</span><span className="font-medium">{fmt(subtotals.guestTables)}</span></div>}
                    {activeZones.photoZone && <div className="flex justify-between"><span className="text-muted-foreground">Фотозона</span><span className="font-medium">{fmt(subtotals.photoZone)}</span></div>}
                    {activeZones.welcome && <div className="flex justify-between"><span className="text-muted-foreground">Велком зона</span><span className="font-medium">{fmt(subtotals.welcome)}</span></div>}
                    {activeZones.ceilings && <div className="flex justify-between"><span className="text-muted-foreground">Потолки</span><span className="font-medium">{fmt(subtotals.ceilings)}</span></div>}
                    {activeZones.furniture && <div className="flex justify-between"><span className="text-muted-foreground">Мебель</span><span className="font-medium">{fmt(subtotals.furniture)}</span></div>}
                  </div>
                  <div className="pt-3 border-t border-card-border/50">
                    <div className="flex justify-between items-end mb-5">
                      <span className="text-sm font-medium">Итого:</span>
                      <span className="font-serif text-2xl font-bold text-primary">{fmt(grandTotal)}</span>
                    </div>
                    <div className="space-y-2">
                      <Button
                        className="w-full rounded-xl py-5 text-sm font-semibold tracking-wide"
                        onClick={() => {
                          if (hasActive && grandTotal > 0) {
                            setQuickSubmitted(false);
                            setQuickError("");
                            setQuickName("");
                            setQuickPhone("");
                            setQuickConsent(false);
                            setDialogOpen(true);
                          } else {
                            const el = document.getElementById("portfolio");
                            if (el) el.scrollIntoView({ behavior: "smooth", block: "end" });
                          }
                        }}
                        data-testid="button-submit-estimate"
                      >
                        Отправить заявку <ArrowDown className="ml-2 w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={resetAll}
                        className="w-full rounded-xl text-sm"
                        data-testid="button-reset"
                      >
                        <RefreshCw className="mr-2 w-3 h-3" /> Сбросить расчёт
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center pt-2 leading-relaxed">
                      Для получения полной сметы — оставьте заявку или{" "}
                      <a
                        href="https://t.me/ksenia_klimina_decor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#2AABEE] hover:opacity-80 transition-opacity font-medium"
                      >
                        <SiTelegram size={13} />
                        напишите мне
                      </a>
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="text-xs text-muted-foreground leading-relaxed px-1 space-y-2">
                <p>* Расчёт является предварительным. Точная стоимость зависит от площадки, референсов, логистики и конкретного состава проекта.</p>
                <p>* Сумма монтажа, демонтажа и доставки считается отдельно и зависит от удалённости, масштабов и индивидуализации проекта. Стоимость работ может составлять от 10% на небольшие проекты и до 40% при больших объёмах и ночном монтаже.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile sticky summary — only visible when calculator section is in view */}
        {inView && (
          <div className="lg:hidden fixed bottom-0 left-0 right-0 px-4 pb-safe bg-background/95 backdrop-blur-sm border-t border-border z-40">
            <div className="flex items-center justify-between py-3">
              <span className="text-xs text-muted-foreground">Предварительный итог:</span>
              <span className="font-serif text-xl font-bold text-primary">{fmt(grandTotal)}</span>
            </div>
          </div>
        )}

      </div>

      {/* Quick send dialog */}
      <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">Отправить смету</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Введите имя и номер — смета с расчётом придёт мне сразу
            </DialogDescription>
          </DialogHeader>

          {quickSubmitted ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-primary" />
              <p className="font-semibold text-lg">Смета отправлена!</p>
              <p className="text-sm text-muted-foreground">Свяжусь с вами в ближайшее время</p>
              <Button
                className="mt-2 w-full rounded-xl"
                onClick={() => setDialogOpen(false)}
              >
                Закрыть
              </Button>
            </div>
          ) : (
            <form onSubmit={handleQuickSend} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="quick-name">Ваше имя</Label>
                <Input
                  id="quick-name"
                  placeholder="Анна"
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  required
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="quick-phone">Номер телефона</Label>
                <Input
                  id="quick-phone"
                  placeholder="+7 (999) 000-00-00"
                  type="tel"
                  value={quickPhone}
                  onChange={(e) => setQuickPhone(e.target.value)}
                  required
                  className="rounded-xl"
                />
              </div>
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="quick-consent"
                  checked={quickConsent}
                  onCheckedChange={(v) => setQuickConsent(!!v)}
                  className="mt-0.5 shrink-0"
                />
                <label htmlFor="quick-consent" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                  Я согласен(а) с{" "}
                  <a href="/privacy" target="_blank" rel="noopener noreferrer"
                    className="text-primary underline underline-offset-2 hover:text-primary/80">
                    политикой конфиденциальности
                  </a>{" "}
                  и даю согласие на обработку персональных данных
                </label>
              </div>

              {quickError && (
                <p className="text-sm text-destructive">{quickError}</p>
              )}
              <Button
                type="submit"
                disabled={quickSubmitting || !quickName.trim() || !quickPhone.trim() || !quickConsent}
                className="w-full rounded-xl py-5 font-semibold gap-2"
              >
                {quickSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                    Отправляем...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Отправить смету
                  </>
                )}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

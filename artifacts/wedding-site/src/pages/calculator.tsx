import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { PRICES } from "@/config/prices";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Minus, Plus, RefreshCw, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";

const formatPrice = (price: number) => price.toLocaleString('ru-RU') + ' ₽';

function Stepper({ value, onChange, min = 0 }: { value: number; onChange: (val: number) => void; min?: number }) {
  return (
    <div className="flex items-center gap-3">
      <Button 
        variant="outline" 
        size="icon" 
        className="h-8 w-8 rounded-full" 
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="w-6 text-center font-medium">{value}</span>
      <Button 
        variant="outline" 
        size="icon" 
        className="h-8 w-8 rounded-full" 
        onClick={() => onChange(value + 1)}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default function CalculatorPage() {
  // State for selections
  const [activeZones, setActiveZones] = useState<Record<string, boolean>>({});
  
  // Presidium
  const [presidiumBackdrop, setPresidiumBackdrop] = useState<string>("none");
  const [presidiumBackdropSize, setPresidiumBackdropSize] = useState<string>("x2_3");
  const [presidiumTable, setPresidiumTable] = useState<string>("none");
  const [presidiumLiveFlowers, setPresidiumLiveFlowers] = useState(0);
  const [presidiumArtFlowers, setPresidiumArtFlowers] = useState(0);
  const [presidiumNatCandles, setPresidiumNatCandles] = useState(0);
  const [presidiumElecCandles, setPresidiumElecCandles] = useState(0);

  // Ceremony
  const [ceremonyPodium, setCeremonyPodium] = useState<string>("none");

  // Guest Tables
  const [guestTablecloths, setGuestTablecloths] = useState(0);
  const [guestNapkins, setGuestNapkins] = useState(0);
  const [guestLiveFlowers, setGuestLiveFlowers] = useState(0);
  const [guestArtFlowers, setGuestArtFlowers] = useState(0);
  const [guestNatCandles, setGuestNatCandles] = useState(0);
  const [guestElecCandles, setGuestElecCandles] = useState(0);

  // Photo Zone
  const [photoBackdrop, setPhotoBackdrop] = useState<string>("none");
  const [photoArches, setPhotoArches] = useState(0);
  const [photoColumns, setPhotoColumns] = useState(0);

  // Welcome Zone
  const [welcomeElement, setWelcomeElement] = useState<string>("none");
  const [welcomeSeating, setWelcomeSeating] = useState(false);
  const [welcomeBuffetTablecloths, setWelcomeBuffetTablecloths] = useState(0);
  const [welcomeBuffetFlowers, setWelcomeBuffetFlowers] = useState(0);

  // Ceilings
  const [ceilingWidth, setCeilingWidth] = useState<number>(0);
  const [ceilingLength, setCeilingLength] = useState<number>(0);
  const [ceilingTreatment, setCeilingTreatment] = useState<string>("none");
  const [ceilingChandeliers, setCeilingChandeliers] = useState(0);

  // Furniture
  const [furnChairs, setFurnChairs] = useState(0);
  const [furnSofas, setFurnSofas] = useState(0);
  const [furnCarpets, setFurnCarpets] = useState(0);
  const [furnArmchairs, setFurnArmchairs] = useState(0);
  const [furnLamps, setFurnLamps] = useState(0);
  const [furnCoffeeTables, setFurnCoffeeTables] = useState(0);

  const handleZoneToggle = (zone: string, checked: boolean) => {
    setActiveZones(prev => ({ ...prev, [zone]: checked }));
  };

  const resetAll = () => {
    setActiveZones({});
    setPresidiumBackdrop("none"); setPresidiumBackdropSize("x2_3"); setPresidiumTable("none");
    setPresidiumLiveFlowers(0); setPresidiumArtFlowers(0); setPresidiumNatCandles(0); setPresidiumElecCandles(0);
    setCeremonyPodium("none");
    setGuestTablecloths(0); setGuestNapkins(0); setGuestLiveFlowers(0); setGuestArtFlowers(0); setGuestNatCandles(0); setGuestElecCandles(0);
    setPhotoBackdrop("none"); setPhotoArches(0); setPhotoColumns(0);
    setWelcomeElement("none"); setWelcomeSeating(false); setWelcomeBuffetTablecloths(0); setWelcomeBuffetFlowers(0);
    setCeilingWidth(0); setCeilingLength(0); setCeilingTreatment("none"); setCeilingChandeliers(0);
    setFurnChairs(0); setFurnSofas(0); setFurnCarpets(0); setFurnArmchairs(0); setFurnLamps(0); setFurnCoffeeTables(0);
  };

  // Calculations
  const calculatePresidium = () => {
    if (!activeZones.presidium) return 0;
    let total = 0;
    if (presidiumBackdrop !== "none") {
      const base = PRICES.presidium.backdrop[presidiumBackdrop as keyof typeof PRICES.presidium.backdrop] || 0;
      const mult = PRICES.presidium.backdropSizeMultiplier[presidiumBackdropSize as keyof typeof PRICES.presidium.backdropSizeMultiplier] || 1;
      total += base * mult;
    }
    if (presidiumTable !== "none") total += PRICES.presidium.table[presidiumTable as keyof typeof PRICES.presidium.table] || 0;
    total += presidiumLiveFlowers * PRICES.presidium.flowers.live;
    total += presidiumArtFlowers * PRICES.presidium.flowers.artificial;
    total += presidiumNatCandles * PRICES.presidium.candles.natural;
    total += presidiumElecCandles * PRICES.presidium.candles.electronic;
    return total;
  };

  const calculateCeremony = () => {
    if (!activeZones.ceremony) return 0;
    if (ceremonyPodium !== "none") return PRICES.ceremony.podium[ceremonyPodium as keyof typeof PRICES.ceremony.podium] || 0;
    return 0;
  };

  const calculateGuestTables = () => {
    if (!activeZones.guestTables) return 0;
    let total = 0;
    total += guestTablecloths * PRICES.guestTables.tablecloth;
    total += guestNapkins * PRICES.guestTables.napkin;
    total += guestLiveFlowers * PRICES.guestTables.flowers.live;
    total += guestArtFlowers * PRICES.guestTables.flowers.artificial;
    total += guestNatCandles * PRICES.guestTables.candles.natural;
    total += guestElecCandles * PRICES.guestTables.candles.electronic;
    return total;
  };

  const calculatePhotoZone = () => {
    if (!activeZones.photoZone) return 0;
    let total = 0;
    if (photoBackdrop !== "none") total += PRICES.photoZone.backdrop[photoBackdrop as keyof typeof PRICES.photoZone.backdrop] || 0;
    total += photoArches * PRICES.photoZone.arch;
    total += photoColumns * PRICES.photoZone.column;
    return total;
  };

  const calculateWelcome = () => {
    if (!activeZones.welcome) return 0;
    let total = 0;
    if (welcomeElement !== "none") total += PRICES.welcomeZone.element[welcomeElement as keyof typeof PRICES.welcomeZone.element] || 0;
    if (welcomeSeating) total += PRICES.welcomeZone.seatingChart;
    total += welcomeBuffetTablecloths * PRICES.welcomeZone.buffet.tablecloth;
    total += welcomeBuffetFlowers * PRICES.welcomeZone.buffet.flowers;
    return total;
  };

  const calculateCeilings = () => {
    if (!activeZones.ceilings) return 0;
    let total = 0;
    const area = (ceilingWidth || 0) * (ceilingLength || 0);
    if (ceilingTreatment !== "none" && area > 0) {
      total += area * (PRICES.ceilings[ceilingTreatment as keyof typeof PRICES.ceilings] || 0);
    }
    total += ceilingChandeliers * PRICES.ceilings.chandelier;
    return total;
  };

  const calculateFurniture = () => {
    if (!activeZones.furniture) return 0;
    let total = 0;
    total += furnChairs * PRICES.furniture.chair;
    total += furnSofas * PRICES.furniture.sofa;
    total += furnCarpets * PRICES.furniture.carpet;
    total += furnArmchairs * PRICES.furniture.armchair;
    total += furnLamps * PRICES.furniture.lamp;
    total += furnCoffeeTables * PRICES.furniture.coffeeTable;
    return total;
  };

  const subtotals = {
    presidium: calculatePresidium(),
    ceremony: calculateCeremony(),
    guestTables: calculateGuestTables(),
    photoZone: calculatePhotoZone(),
    welcome: calculateWelcome(),
    ceilings: calculateCeilings(),
    furniture: calculateFurniture(),
  };

  const grandTotal = Object.values(subtotals).reduce((a, b) => a + b, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-background pb-32 md:pb-16 pt-8 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">Калькулятор декора свадьбы</h1>
          <p className="text-muted-foreground text-lg">Предварительный расчёт стоимости оформления</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div 
            className="flex-1 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Presidium */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      id="zone-presidium" 
                      checked={activeZones.presidium || false}
                      onCheckedChange={(c) => handleZoneToggle('presidium', !!c)}
                    />
                    <Label htmlFor="zone-presidium" className="text-xl font-serif font-medium cursor-pointer">Президиум (стол молодых)</Label>
                  </div>
                </CardHeader>
                {activeZones.presidium && (
                  <CardContent className="pt-6 space-y-8 animate-in slide-in-from-top-2 duration-300">
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Задник</h4>
                      <RadioGroup value={presidiumBackdrop} onValueChange={setPresidiumBackdrop} className="grid gap-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="pb-none" /><Label htmlFor="pb-none">Нет</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="fabric" id="pb-fab" /><Label htmlFor="pb-fab">Ткань ({formatPrice(PRICES.presidium.backdrop.fabric)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="banner" id="pb-ban" /><Label htmlFor="pb-ban">Баннер ({formatPrice(PRICES.presidium.backdrop.banner)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="fabricBanner" id="pb-fb" /><Label htmlFor="pb-fb">Ткань + баннер ({formatPrice(PRICES.presidium.backdrop.fabricBanner)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="metalConstruction" id="pb-met" /><Label htmlFor="pb-met">Металлические конструкции ({formatPrice(PRICES.presidium.backdrop.metalConstruction)})</Label></div>
                      </RadioGroup>
                      
                      {presidiumBackdrop !== "none" && (
                        <div className="mt-4 pl-6 border-l-2 border-primary/20 space-y-3">
                          <h5 className="text-sm font-medium text-muted-foreground">Размер задника (коэффициент)</h5>
                          <RadioGroup value={presidiumBackdropSize} onValueChange={setPresidiumBackdropSize} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            <div className="flex items-center space-x-2"><RadioGroupItem value="x2_3" id="pbs-1" /><Label htmlFor="pbs-1">2×3 (×1.0)</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="x3_3" id="pbs-2" /><Label htmlFor="pbs-2">3×3 (×1.3)</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="x4_3" id="pbs-3" /><Label htmlFor="pbs-3">4×3 (×1.6)</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="x5_4" id="pbs-4" /><Label htmlFor="pbs-4">5×4 (×2.1)</Label></div>
                          </RadioGroup>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Оформление стола</h4>
                      <RadioGroup value={presidiumTable} onValueChange={setPresidiumTable} className="grid gap-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="pt-none" /><Label htmlFor="pt-none">Нет</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="designer" id="pt-des" /><Label htmlFor="pt-des">Дизайнерский стол ({formatPrice(PRICES.presidium.table.designer)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="velvetTablecloth" id="pt-vel" /><Label htmlFor="pt-vel">Бархатная скатерть ({formatPrice(PRICES.presidium.table.velvetTablecloth)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="ruffleTablecloth" id="pt-ruf" /><Label htmlFor="pt-ruf">Скатерть с воланами ({formatPrice(PRICES.presidium.table.ruffleTablecloth)})</Label></div>
                      </RadioGroup>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-medium text-foreground">Флористика (шт)</h4>
                        <div className="flex justify-between items-center">
                          <Label>Живые ({formatPrice(PRICES.presidium.flowers.live)})</Label>
                          <Stepper value={presidiumLiveFlowers} onChange={setPresidiumLiveFlowers} />
                        </div>
                        <div className="flex justify-between items-center">
                          <Label>Искусственные ({formatPrice(PRICES.presidium.flowers.artificial)})</Label>
                          <Stepper value={presidiumArtFlowers} onChange={setPresidiumArtFlowers} />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-medium text-foreground">Свечи (шт)</h4>
                        <div className="flex justify-between items-center">
                          <Label>Натуральные ({formatPrice(PRICES.presidium.candles.natural)})</Label>
                          <Stepper value={presidiumNatCandles} onChange={setPresidiumNatCandles} />
                        </div>
                        <div className="flex justify-between items-center">
                          <Label>Электронные ({formatPrice(PRICES.presidium.candles.electronic)})</Label>
                          <Stepper value={presidiumElecCandles} onChange={setPresidiumElecCandles} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* Ceremony */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="zone-ceremony" checked={activeZones.ceremony || false} onCheckedChange={(c) => handleZoneToggle('ceremony', !!c)} />
                    <Label htmlFor="zone-ceremony" className="text-xl font-serif font-medium cursor-pointer">Выездная церемония</Label>
                  </div>
                </CardHeader>
                {activeZones.ceremony && (
                  <CardContent className="pt-6 space-y-6">
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Подиум</h4>
                      <RadioGroup value={ceremonyPodium} onValueChange={setCeremonyPodium} className="grid sm:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="cp-none" /><Label htmlFor="cp-none">Нет</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="round3m" id="cp-r3" /><Label htmlFor="cp-r3">Круглый d=3м ({formatPrice(PRICES.ceremony.podium.round3m)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="square3x3" id="cp-s3" /><Label htmlFor="cp-s3">Квадратный 3×3 ({formatPrice(PRICES.ceremony.podium.square3x3)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="rect3x4" id="cp-r34" /><Label htmlFor="cp-r34">Прямоугольный 3×4 ({formatPrice(PRICES.ceremony.podium.rect3x4)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="rect3x5" id="cp-r35" /><Label htmlFor="cp-r35">Прямоугольный 3×5 ({formatPrice(PRICES.ceremony.podium.rect3x5)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="rect3x6" id="cp-r36" /><Label htmlFor="cp-r36">Прямоугольный 3×6 ({formatPrice(PRICES.ceremony.podium.rect3x6)})</Label></div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* Guest Tables */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="zone-guest" checked={activeZones.guestTables || false} onCheckedChange={(c) => handleZoneToggle('guestTables', !!c)} />
                    <Label htmlFor="zone-guest" className="text-xl font-serif font-medium cursor-pointer">Столы гостей</Label>
                  </div>
                </CardHeader>
                {activeZones.guestTables && (
                  <CardContent className="pt-6 grid sm:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Текстиль (шт)</h4>
                      <div className="flex justify-between items-center">
                        <Label>Скатерти ({formatPrice(PRICES.guestTables.tablecloth)})</Label>
                        <Stepper value={guestTablecloths} onChange={setGuestTablecloths} />
                      </div>
                      <div className="flex justify-between items-center">
                        <Label>Салфетки ({formatPrice(PRICES.guestTables.napkin)})</Label>
                        <Stepper value={guestNapkins} onChange={setGuestNapkins} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Флористика на столы (шт)</h4>
                      <div className="flex justify-between items-center">
                        <Label>Живые ({formatPrice(PRICES.guestTables.flowers.live)})</Label>
                        <Stepper value={guestLiveFlowers} onChange={setGuestLiveFlowers} />
                      </div>
                      <div className="flex justify-between items-center">
                        <Label>Искусств. ({formatPrice(PRICES.guestTables.flowers.artificial)})</Label>
                        <Stepper value={guestArtFlowers} onChange={setGuestArtFlowers} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Свечи на столы (шт)</h4>
                      <div className="flex justify-between items-center">
                        <Label>Натуральные ({formatPrice(PRICES.guestTables.candles.natural)})</Label>
                        <Stepper value={guestNatCandles} onChange={setGuestNatCandles} />
                      </div>
                      <div className="flex justify-between items-center">
                        <Label>Электронные ({formatPrice(PRICES.guestTables.candles.electronic)})</Label>
                        <Stepper value={guestElecCandles} onChange={setGuestElecCandles} />
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* Photo Zone */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="zone-photo" checked={activeZones.photoZone || false} onCheckedChange={(c) => handleZoneToggle('photoZone', !!c)} />
                    <Label htmlFor="zone-photo" className="text-xl font-serif font-medium cursor-pointer">Фотозона</Label>
                  </div>
                </CardHeader>
                {activeZones.photoZone && (
                  <CardContent className="pt-6 space-y-6">
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Основа</h4>
                      <RadioGroup value={photoBackdrop} onValueChange={setPhotoBackdrop} className="grid sm:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="ph-none" /><Label htmlFor="ph-none">Нет</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="banner" id="ph-ban" /><Label htmlFor="ph-ban">Баннер ({formatPrice(PRICES.photoZone.backdrop.banner)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="fabric" id="ph-fab" /><Label htmlFor="ph-fab">Ткань ({formatPrice(PRICES.photoZone.backdrop.fabric)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="fabricBanner" id="ph-fb" /><Label htmlFor="ph-fb">Ткань + баннер ({formatPrice(PRICES.photoZone.backdrop.fabricBanner)})</Label></div>
                      </RadioGroup>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-medium text-foreground">Конструкции (шт)</h4>
                        <div className="flex justify-between items-center">
                          <Label>Арки ({formatPrice(PRICES.photoZone.arch)})</Label>
                          <Stepper value={photoArches} onChange={setPhotoArches} />
                        </div>
                        <div className="flex justify-between items-center">
                          <Label>Колонны ({formatPrice(PRICES.photoZone.column)})</Label>
                          <Stepper value={photoColumns} onChange={setPhotoColumns} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* Welcome Zone */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="zone-welcome" checked={activeZones.welcome || false} onCheckedChange={(c) => handleZoneToggle('welcome', !!c)} />
                    <Label htmlFor="zone-welcome" className="text-xl font-serif font-medium cursor-pointer">Велком зона</Label>
                  </div>
                </CardHeader>
                {activeZones.welcome && (
                  <CardContent className="pt-6 space-y-6">
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Приветственный элемент</h4>
                      <RadioGroup value={welcomeElement} onValueChange={setWelcomeElement} className="grid sm:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="w-none" /><Label htmlFor="w-none">Нет</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="mirror" id="w-mir" /><Label htmlFor="w-mir">Зеркало ({formatPrice(PRICES.welcomeZone.element.mirror)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="poster" id="w-post" /><Label htmlFor="w-post">Плакат ({formatPrice(PRICES.welcomeZone.element.poster)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="sign" id="w-sign" /><Label htmlFor="w-sign">Знак ({formatPrice(PRICES.welcomeZone.element.sign)})</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="fabricSign" id="w-fab" /><Label htmlFor="w-fab">Ткань с надписью ({formatPrice(PRICES.welcomeZone.element.fabricSign)})</Label></div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-4 pt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="w-seat" checked={welcomeSeating} onCheckedChange={(c) => setWelcomeSeating(!!c)} />
                        <Label htmlFor="w-seat">Схема рассадки гостей ({formatPrice(PRICES.welcomeZone.seatingChart)})</Label>
                      </div>
                    </div>
                    <div className="space-y-4 pt-2">
                      <h4 className="font-medium text-foreground">Фуршетный стол</h4>
                      <div className="flex flex-col sm:flex-row gap-6">
                        <div className="flex-1 flex justify-between items-center">
                          <Label>Скатерти ({formatPrice(PRICES.welcomeZone.buffet.tablecloth)})</Label>
                          <Stepper value={welcomeBuffetTablecloths} onChange={setWelcomeBuffetTablecloths} />
                        </div>
                        <div className="flex-1 flex justify-between items-center">
                          <Label>Цветы ({formatPrice(PRICES.welcomeZone.buffet.flowers)})</Label>
                          <Stepper value={welcomeBuffetFlowers} onChange={setWelcomeBuffetFlowers} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* Ceilings */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="zone-ceilings" checked={activeZones.ceilings || false} onCheckedChange={(c) => handleZoneToggle('ceilings', !!c)} />
                    <Label htmlFor="zone-ceilings" className="text-xl font-serif font-medium cursor-pointer">Потолки</Label>
                  </div>
                </CardHeader>
                {activeZones.ceilings && (
                  <CardContent className="pt-6 space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Ширина зала (м)</Label>
                        <Input type="number" min="0" value={ceilingWidth || ""} onChange={(e) => setCeilingWidth(parseFloat(e.target.value) || 0)} className="bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label>Длина зала (м)</Label>
                        <Input type="number" min="0" value={ceilingLength || ""} onChange={(e) => setCeilingLength(parseFloat(e.target.value) || 0)} className="bg-background" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-medium text-foreground">Покрытие (за м²) — Площадь: {(ceilingWidth || 0) * (ceilingLength || 0)} м²</h4>
                      <RadioGroup value={ceilingTreatment} onValueChange={setCeilingTreatment} className="grid sm:grid-cols-2 gap-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="c-none" /><Label htmlFor="c-none">Нет</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="fabric" id="c-fab" /><Label htmlFor="c-fab">Ткань ({formatPrice(PRICES.ceilings.fabric)}/м²)</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="greenery" id="c-grn" /><Label htmlFor="c-grn">Зелень ({formatPrice(PRICES.ceilings.greenery)}/м²)</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="gauze" id="c-gaz" /><Label htmlFor="c-gaz">Кисея ({formatPrice(PRICES.ceilings.gauze)}/м²)</Label></div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center max-w-sm">
                        <Label>Люстры ({formatPrice(PRICES.ceilings.chandelier)})</Label>
                        <Stepper value={ceilingChandeliers} onChange={setCeilingChandeliers} />
                      </div>
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

            {/* Furniture */}
            <motion.div variants={itemVariants}>
              <Card className="overflow-hidden border-border/60 shadow-sm">
                <CardHeader className="bg-secondary/30 pb-4">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="zone-furniture" checked={activeZones.furniture || false} onCheckedChange={(c) => handleZoneToggle('furniture', !!c)} />
                    <Label htmlFor="zone-furniture" className="text-xl font-serif font-medium cursor-pointer">Аренда мебели</Label>
                  </div>
                </CardHeader>
                {activeZones.furniture && (
                  <CardContent className="pt-6 grid sm:grid-cols-2 gap-6">
                    <div className="flex justify-between items-center">
                      <Label>Стулья ({formatPrice(PRICES.furniture.chair)})</Label>
                      <Stepper value={furnChairs} onChange={setFurnChairs} />
                    </div>
                    <div className="flex justify-between items-center">
                      <Label>Диван ({formatPrice(PRICES.furniture.sofa)})</Label>
                      <Stepper value={furnSofas} onChange={setFurnSofas} />
                    </div>
                    <div className="flex justify-between items-center">
                      <Label>Ковер ({formatPrice(PRICES.furniture.carpet)})</Label>
                      <Stepper value={furnCarpets} onChange={setFurnCarpets} />
                    </div>
                    <div className="flex justify-between items-center">
                      <Label>Кресло ({formatPrice(PRICES.furniture.armchair)})</Label>
                      <Stepper value={furnArmchairs} onChange={setFurnArmchairs} />
                    </div>
                    <div className="flex justify-between items-center">
                      <Label>Торшер ({formatPrice(PRICES.furniture.lamp)})</Label>
                      <Stepper value={furnLamps} onChange={setFurnLamps} />
                    </div>
                    <div className="flex justify-between items-center">
                      <Label>Журнальный стол ({formatPrice(PRICES.furniture.coffeeTable)})</Label>
                      <Stepper value={furnCoffeeTables} onChange={setFurnCoffeeTables} />
                    </div>
                  </CardContent>
                )}
              </Card>
            </motion.div>

          </motion.div>

          {/* Summary Panel */}
          <div className="lg:w-80 relative">
            <div className="sticky top-24 space-y-6">
              <Card className="border-border shadow-md bg-card/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-xl">Ваша смета</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    {activeZones.presidium && <div className="flex justify-between"><span className="text-muted-foreground">Президиум</span><span className="font-medium">{formatPrice(subtotals.presidium)}</span></div>}
                    {activeZones.ceremony && <div className="flex justify-between"><span className="text-muted-foreground">Церемония</span><span className="font-medium">{formatPrice(subtotals.ceremony)}</span></div>}
                    {activeZones.guestTables && <div className="flex justify-between"><span className="text-muted-foreground">Столы гостей</span><span className="font-medium">{formatPrice(subtotals.guestTables)}</span></div>}
                    {activeZones.photoZone && <div className="flex justify-between"><span className="text-muted-foreground">Фотозона</span><span className="font-medium">{formatPrice(subtotals.photoZone)}</span></div>}
                    {activeZones.welcome && <div className="flex justify-between"><span className="text-muted-foreground">Велком зона</span><span className="font-medium">{formatPrice(subtotals.welcome)}</span></div>}
                    {activeZones.ceilings && <div className="flex justify-between"><span className="text-muted-foreground">Потолки</span><span className="font-medium">{formatPrice(subtotals.ceilings)}</span></div>}
                    {activeZones.furniture && <div className="flex justify-between"><span className="text-muted-foreground">Мебель</span><span className="font-medium">{formatPrice(subtotals.furniture)}</span></div>}
                    
                    {Object.values(activeZones).every(v => !v) && (
                      <p className="text-muted-foreground italic text-center py-4">Выберите зоны для расчёта</p>
                    )}
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="flex justify-between items-end mb-6">
                      <span className="font-medium">Итого:</span>
                      <span className="text-2xl font-serif font-bold text-primary">{formatPrice(grandTotal)}</span>
                    </div>
                    
                    <div className="space-y-3">
                      <Button asChild className="w-full rounded-xl py-6" size="lg">
                        <Link href="/about">
                          Отправить заявку <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" onClick={resetAll} className="w-full rounded-xl" size="sm">
                        <RefreshCw className="mr-2 w-3 h-3" /> Сбросить расчёт
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <p className="text-xs text-muted-foreground leading-relaxed px-2">
                * Расчёт является предварительным. Точная стоимость зависит от площадки, референсов, логистики и конкретного состава проекта.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Sticky Summary */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/90 backdrop-blur-md border-t border-border shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-40">
        <div className="flex items-center justify-between mb-3">
          <span className="font-medium text-sm">Итого предварительно:</span>
          <span className="text-xl font-serif font-bold text-primary">{formatPrice(grandTotal)}</span>
        </div>
        <Button asChild className="w-full rounded-xl" size="lg">
          <Link href="/about">Оставить заявку</Link>
        </Button>
      </div>
    </div>
  );
}

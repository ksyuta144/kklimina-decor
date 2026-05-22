import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Heart, Send } from "lucide-react";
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

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function RequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);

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

  return (
    <div className="min-h-screen py-20 px-6 flex flex-col">
      <div className="container mx-auto max-w-xl flex-1">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-10">
          <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Связаться</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Оставить заявку</h2>
          <div className="w-16 h-px bg-primary mx-auto mt-4" />
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <Card className="border-card-border shadow-2xl bg-card">
            <CardContent className="p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-primary/30">
                    <Heart className="w-8 h-8 text-primary fill-primary" />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground">Спасибо!</h3>
                  <p className="text-muted-foreground">Ксения свяжется с вами в течение 24 часов.</p>
                  <button
                    className="mt-8 w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-wide uppercase hover:border-muted-foreground/40 transition-all duration-200"
                    onClick={() => setSubmitted(false)}
                  >
                    Отправить ещё одну заявку
                  </button>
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
                            <FormControl><Input placeholder="Анна" {...field} /></FormControl>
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
                            <FormControl><Input placeholder="+7 (996) 000-00-00" {...field} /></FormControl>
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
                            <FormControl><Input type="date" {...field} /></FormControl>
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
                            <FormControl><Input type="number" placeholder="50" {...field} /></FormControl>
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
                          <FormControl><Input placeholder="Название ресторана или базы отдыха" {...field} /></FormControl>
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
                              {BUDGETS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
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
                          <div className="mb-3"><FormLabel>Интересующие зоны декора</FormLabel></div>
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
                                        onCheckedChange={(checked) =>
                                          checked
                                            ? field.onChange([...(field.value || []), zone])
                                            : field.onChange(field.value?.filter((v) => v !== zone))
                                        }
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal cursor-pointer text-sm text-muted-foreground">{zone}</FormLabel>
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
                            <Textarea placeholder="Расскажите о ваших пожеланиях, стиле или цвете свадьбы..." className="min-h-[100px] resize-y" {...field} />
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
                          <span className="text-primary underline underline-offset-2 hover:text-primary/80">политикой конфиденциальности</span>
                        </Link>{" "}
                        и даю согласие на обработку персональных данных
                      </label>
                    </div>

                    {submitError && <p className="text-sm text-destructive text-center">{submitError}</p>}

                    <button
                      type="submit"
                      disabled={submitting || !consentGiven}
                      className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-[0.2em] uppercase hover:border-muted-foreground/40 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      data-testid="button-submit-request"
                    >
                      {submitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-muted-foreground/40 border-t-foreground rounded-full animate-spin" />
                          Отправляем...
                        </>
                      ) : (
                        <><Send className="w-4 h-4" /> Отправить заявку</>
                      )}
                    </button>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 flex flex-col gap-3"
        >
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

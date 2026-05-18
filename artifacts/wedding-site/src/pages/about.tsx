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
import { Heart } from "lucide-react";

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

const PORTFOLIO_ITEMS = [
  { category: "Президиум", gradient: "from-[#1a0a10] via-[#3d1a28] to-[#5a1535]" },
  { category: "Флористика", gradient: "from-[#0d0a12] via-[#2a1540] to-[#401a55]" },
  { category: "Церемония", gradient: "from-[#120a0a] via-[#3d1020] to-[#5e1530]" },
  { category: "Велком зона", gradient: "from-[#0a0a0a] via-[#2a1520] to-[#451835]" },
  { category: "Столы гостей", gradient: "from-[#10080d] via-[#381225] to-[#52173a]" },
  { category: "Потолочный декор", gradient: "from-[#0d0810] via-[#2e1238] to-[#4a1850]" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function PortfolioSection() {
  const [submitted, setSubmitted] = useState(false);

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

  const onSubmit = (_data: FormValues) => {
    setSubmitted(true);
  };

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
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Портфолио</h2>
            <div className="w-16 h-px bg-primary mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {PORTFOLIO_ITEMS.map(({ category, gradient }, i) => (
              <motion.div key={i} variants={fadeUp} className="group cursor-pointer">
                <div className={`aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br ${gradient} relative transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-primary/10`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="w-6 h-px bg-primary mb-2" />
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium text-muted-foreground text-center tracking-wide">{category}</p>
              </motion.div>
            ))}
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

                    <Button type="submit" className="w-full py-6 text-base font-semibold rounded-xl tracking-wide" data-testid="button-submit-request">
                      Отправить заявку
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

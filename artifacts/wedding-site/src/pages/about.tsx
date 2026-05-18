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

const PORTFOLIO_CATEGORIES = [
  "Президиум", "Флористика", "Церемония", "Велком зона", "Столы гостей", "Потолочный декор"
];

export default function AboutPage() {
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

  const onSubmit = (data: FormValues) => {
    console.log(data);
    setSubmitted(true);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-8 px-4">
      <div className="container mx-auto max-w-4xl space-y-24">
        
        {/* Section 1: About */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Обо мне</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed text-lg text-left md:text-center">
            <p>
              Привет! Меня зовут Ксения Климина — свадебный декоратор из Уфы. Я создаю свадьбы, в которых каждый цветок, каждая деталь несёт смысл и рассказывает историю именно вашей пары. Мой подход — это внимательное слушание, тщательное планирование и безупречное исполнение.
            </p>
            <p>
              Я работаю в различных стилях: от лёгкого бохо до роскошного флорального декора. Ценю натуральные материалы, живые цветы и нестандартные решения, которые удивляют гостей.
            </p>
            <p className="font-medium text-foreground italic font-serif">
              Буду рада стать частью вашего особенного дня.
            </p>
          </div>
        </motion.section>

        {/* Section 2: Portfolio */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="space-y-8"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-center">Портфолио</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {PORTFOLIO_CATEGORIES.map((category, i) => (
              <motion.div 
                key={i}
                variants={fadeUp}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-3 bg-gradient-to-br from-secondary/50 via-primary/20 to-accent/40 transition-transform duration-500 group-hover:scale-[1.02] shadow-sm relative">
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-medium text-foreground/80 text-sm md:text-base text-center font-serif">{category}</h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Section 3: Request Form */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-xl mx-auto"
        >
          <Card className="border-border/60 shadow-md overflow-hidden">
            <div className="bg-primary/10 py-6 px-6 text-center border-b border-border/40">
              <h2 className="text-2xl font-serif font-bold text-foreground flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 text-primary" /> Оставить заявку
              </h2>
            </div>
            <CardContent className="p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-8 h-8 text-primary fill-primary" />
                  </div>
                  <h3 className="text-2xl font-serif text-foreground">Спасибо!</h3>
                  <p className="text-muted-foreground text-lg">Ксения свяжется с вами в течение 24 часов.</p>
                  <Button variant="outline" className="mt-8" onClick={() => setSubmitted(false)}>
                    Отправить еще одну заявку
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ваше имя *</FormLabel>
                            <FormControl>
                              <Input placeholder="Анна" {...field} className="bg-background" />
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
                              <Input placeholder="+7 (900) 000-00-00" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="weddingDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Дата свадьбы *</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} className="bg-background" />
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
                              <Input type="number" placeholder="50" {...field} className="bg-background" />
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
                            <Input placeholder="Название ресторана или базы отдыха" {...field} className="bg-background" />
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
                              <SelectTrigger className="bg-background">
                                <SelectValue placeholder="Выберите бюджет" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {BUDGETS.map((budget) => (
                                <SelectItem key={budget} value={budget}>{budget}</SelectItem>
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
                          <div className="mb-4">
                            <FormLabel>Интересующие зоны декора</FormLabel>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            {ZONES.map((zone) => (
                              <FormField
                                key={zone}
                                control={form.control}
                                name="decorZones"
                                render={({ field }) => {
                                  return (
                                    <FormItem
                                      key={zone}
                                      className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(zone)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...(field.value || []), zone])
                                              : field.onChange(
                                                  field.value?.filter(
                                                    (value) => value !== zone
                                                  )
                                                )
                                          }}
                                        />
                                      </FormControl>
                                      <FormLabel className="font-normal cursor-pointer text-sm">
                                        {zone}
                                      </FormLabel>
                                    </FormItem>
                                  )
                                }}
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
                              className="min-h-[100px] resize-y bg-background" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full py-6 text-lg rounded-xl" data-testid="button-submit-request">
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

import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-6 flex flex-col">
      <div className="container mx-auto max-w-2xl flex-1">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-xs text-primary tracking-[0.3em] uppercase mb-3">Обо мне</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">Ксения Климина</h2>
          <div className="w-16 h-px bg-primary mx-auto mt-4" />
        </motion.section>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
          className="space-y-6 text-muted-foreground leading-relaxed text-base"
        >
          <motion.p variants={fadeUp}>
            Привет! Меня зовут Ксения Климина — декоратор из Уфы. Люблю свадьбы, в которых каждая деталь несёт смысл и рассказывает историю о Вас.
          </motion.p>
          <motion.p variants={fadeUp}>
            Мой подход — это слушать, понимать и предлагать то, что вам подойдет. Люблю узнавать вашу историю любви и вносить это лёгкими акцентами в декор, как ненавязчивый намёк.
          </motion.p>
          <motion.p variants={fadeUp} className="font-serif text-lg italic text-foreground/80">
            Я работаю в различных стилях: от классической свадьбы до смелых идей со шкафами и бочками. Ценю необычные сочетания и нестандартные решения, которые приятно удивят Вас и Ваших гостей.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 flex flex-col gap-3"
        >
          <Link href="/portfolio">
            <button className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-wide uppercase hover:border-muted-foreground/40 transition-all duration-200">
              Посмотреть портфолио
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

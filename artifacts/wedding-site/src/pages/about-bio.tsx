import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Full-format hero photo */}
      <section className="relative w-full overflow-hidden">
        <div className="relative w-full aspect-[3/4] md:aspect-[16/10] max-h-[100svh]">
          <img
            src="/photo.jpeg"
            alt="Ксения Климина"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/70" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-0 left-0 right-0 px-6 pb-10 md:pb-16 text-center"
          >
            <p className="text-sm md:text-base text-primary tracking-[0.4em] uppercase mb-4">Обо мне</p>
            <h1 className="font-display uppercase tracking-[0.12em] text-white text-6xl sm:text-7xl md:text-8xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] leading-[1.05]">
              Ксения <span className="text-primary">Климина</span>
            </h1>
            <div className="w-20 h-px bg-primary mx-auto mt-5" />
          </motion.div>
        </div>
      </section>

      {/* Bio text below */}
      <section className="px-6 py-16 md:py-24">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
            className="space-y-6 text-muted-foreground leading-relaxed text-base md:text-lg"
          >
            <motion.p variants={fadeUp}>
              Привет! Меня зовут Ксения Климина — декоратор из Уфы. Люблю свадьбы, в которых каждая деталь несёт смысл и рассказывает историю о Вас.
            </motion.p>
            <motion.p variants={fadeUp}>
              Мой подход — это слушать, понимать и предлагать то, что вам подойдет. Люблю узнавать вашу историю любви и вносить это лёгкими акцентами в декор, как ненавязчивый намёк.
            </motion.p>
            <motion.p variants={fadeUp} className="font-body-serif text-2xl md:text-[2rem] text-primary/95 leading-snug">
              Я работаю в различных стилях: от классической свадьбы до смелых идей со шкафами и бочками. Ценю необычные сочетания и нестандартные решения, которые приятно удивят Вас и Ваших гостей.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-14 flex flex-col gap-3 max-w-sm mx-auto"
          >
            <Link href="/portfolio">
              <button className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-[0.2em] uppercase hover:border-muted-foreground/40 transition-all duration-200">
                Посмотреть портфолио
              </button>
            </Link>
            <Link href="/calculator">
              <button className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-[0.2em] uppercase hover:bg-primary/85 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20">
                Рассчитать стоимость
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

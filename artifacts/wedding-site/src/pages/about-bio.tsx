import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9 } },
};

type Block =
  | { type: "p"; text: string; accent?: boolean }
  | { type: "photo"; src: string; alt: string; align?: "left" | "right" | "center" };

const blocks: Block[] = [
  { type: "p", text: "Ксения, создаю свадьбы 5 лет и со своими молодожёнами общаюсь на ты.", accent: true },
  { type: "p", text: "Я не создаю свадьбы «как на картинке». Мне важно, чтобы у вашей свадьбы был характер. Ваш характер." },
  { type: "photo", src: "/about/p1-glasses.jpeg", alt: "Ксения Климина", align: "right" },
  { type: "p", text: "Красота без смысла быстро забывается. Мне важно не только «как выглядит», но и «что чувствуется»." },
  { type: "p", text: "А свадьба была ощущением. Историей. Атмосферой, в которую хочется провалиться целиком." },
  { type: "photo", src: "/about/p2-bride.jpeg", alt: "Ксения с невестой", align: "left" },
  { type: "p", text: "Я чувствую даже то, о чём Вы сами ещё не успели сказать вслух. Поэтому для меня подготовка начинается не с выбора цветов и тканей, а с вас самих." },
  { type: "p", text: "Мне важно познакомиться и узнать вас поглубже. Именно поэтому мои анкеты больше похожи не на короткий бриф, а на психологический тест «какая она — ваша любовь»." },
  { type: "photo", src: "/about/p3-pink-shirt.jpeg", alt: "Ксения на оформленной свадьбе", align: "right" },
  { type: "p", text: "Самая красивая свадьба — не та, где всё идеально по трендам. А та, где есть чувство: «это настолько про них».", accent: true },
  { type: "p", text: "Я люблю пары, которые умеют доверять и быть настоящими." },
  { type: "photo", src: "/about/p4-bw.jpeg", alt: "Ксения Климина, чёрно-белый портрет", align: "left" },
  { type: "p", text: "Мне близок декор с глубиной. Когда, например, старое кресло из дома родителей становится частью зоны церемонии. А гости чувствуют себя частью вашей истории." },
  { type: "photo", src: "/about/p5-mirror.jpeg", alt: "Ксения, селфи в зеркале", align: "right" },
  { type: "p", text: "Моя главная цель — сделать так, чтобы во время подготовки вы не утонули в стрессе. Я та, кто поддержит и направит, и поможет получить удовольствие от этого периода подготовки." },
  { type: "p", text: "Потому что свадьба — это не декорации. Это чувство, которое останется с вами спустя годы.", accent: true },
];

function photoAlignClass(align?: "left" | "right" | "center") {
  if (align === "left") return "md:mr-auto md:ml-0";
  if (align === "right") return "md:ml-auto md:mr-0";
  return "mx-auto";
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Full-screen hero photo */}
      <section className="relative w-full overflow-hidden">
        <div className="relative w-full h-[100svh]">
          <img
            src="/about/hero.jpeg"
            alt="Ксения Климина"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-0 left-0 right-0 px-6 pb-12 md:pb-20 text-center"
          >
            <p className="text-sm md:text-base text-primary tracking-[0.4em] uppercase mb-4">Обо мне</p>
            <h1 className="font-display uppercase tracking-[0.12em] text-white text-6xl sm:text-7xl md:text-8xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] leading-[1.05]">
              Ксения <span className="text-primary">Климина</span>
            </h1>
            <div className="w-20 h-px bg-primary mx-auto mt-5" />
          </motion.div>
        </div>
      </section>

      {/* Bio: text paragraphs interleaved with smaller photos */}
      <section className="px-6 py-16 md:py-24">
        <div className="container mx-auto max-w-2xl space-y-10 md:space-y-14">
          {blocks.map((b, i) =>
            b.type === "p" ? (
              <motion.p
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className={
                  b.accent
                    ? "font-body-serif text-2xl md:text-3xl text-primary/95 leading-snug text-center"
                    : "text-muted-foreground leading-relaxed text-base md:text-lg"
                }
              >
                {b.text}
              </motion.p>
            ) : (
              <motion.figure
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeIn}
                className={`relative w-full max-w-[260px] sm:max-w-xs md:max-w-sm overflow-hidden rounded-xl border border-border/40 ${photoAlignClass(b.align)}`}
              >
                <img
                  src={b.src}
                  alt={b.alt}
                  className="w-full aspect-[3/4] object-cover"
                  loading="lazy"
                />
              </motion.figure>
            )
          )}

          {/* Kinescope video — vertical 9:16 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-[320px] md:max-w-sm overflow-hidden rounded-xl border border-border/40 bg-black"
          >
            <div style={{ position: "relative", paddingTop: "177.78%", width: "100%" }}>
              <iframe
                src="https://kinescope.io/embed/4gHxUFPMs6kdetNhM4pdNy"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;"
                frameBorder={0}
                allowFullScreen
                style={{ position: "absolute", width: "100%", height: "100%", top: 0, left: 0 }}
                title="Видео о Ксении"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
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

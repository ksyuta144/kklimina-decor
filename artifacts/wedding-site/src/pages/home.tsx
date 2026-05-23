import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp, SiTelegram, SiVk } from "react-icons/si";
import { Link } from "wouter";

const PHONE = "+7 (996) 104-09-63";
const PHONE_HREF = "tel:+79961040963";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const allSocials = [
  { id: "whatsapp", href: "https://wa.me/79961040963", Icon: SiWhatsapp, label: "WhatsApp" },
  { id: "telegram", href: "https://t.me/ksenia_klimina_decor", Icon: SiTelegram, label: "Telegram" },
  { id: "instagram", href: "https://www.instagram.com/ksenia_klimina_decor?igsh=MzRlODBiNWFlZA==", Icon: SiInstagram, label: "Instagram" },
  { id: "vk", href: "https://vk.ru/ksyuta_k", Icon: SiVk, label: "ВКонтакте" },
];

export default function HomePage() {
  const [phoneRevealed, setPhoneRevealed] = useState(false);

  return (
    <div className="relative flex flex-col">
      {/* HERO — poster style on red curtain */}
      <section className="relative w-full min-h-[100svh] overflow-hidden flex flex-col">
        <img
          src="/hero-red.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 flex-1 flex flex-col items-center px-6 pt-10 md:pt-16 pb-28 md:pb-32 text-center">
          {/* Logo (pink fuchsia mask) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center"
          >
            <img
              src="/logo.png"
              alt="Klimina Decor Studio"
              className="logo-pink h-28 md:h-36 w-auto object-contain"
            />
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-forum text-white/90 uppercase tracking-[0.35em] text-xs sm:text-sm md:text-base mt-10 md:mt-14"
          >
            Свадебный декор <span className="text-primary mx-1">•</span> Уфа
          </motion.p>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-forum text-white uppercase tracking-[0.06em] text-4xl sm:text-5xl md:text-7xl leading-[1.05] mt-7 md:mt-10 [text-shadow:_0_2px_18px_rgba(0,0,0,0.55)]"
          >
            Не просто
            <br />
            красивый декор
          </motion.h1>

          {/* Pink divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-20 h-px bg-primary mt-6 md:mt-8 origin-center"
          />

          {/* Sub headline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-forum text-white uppercase tracking-[0.18em] text-base sm:text-lg md:text-2xl leading-[1.4] mt-6 md:mt-8 max-w-2xl [text-shadow:_0_2px_14px_rgba(0,0,0,0.55)]"
          >
            Атмосфера, в которой
            <br className="hidden sm:block" /> чувствуется ваша история
          </motion.p>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="font-body-serif text-white/85 text-sm sm:text-base md:text-lg leading-relaxed mt-7 md:mt-9 max-w-md [text-shadow:_0_1px_10px_rgba(0,0,0,0.6)]"
          >
            Создаём концептуальные свадьбы для пар, которым важны эмоции,
            глубина и ощущение «это точно про нас».
          </motion.p>

          {/* Years */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="font-forum text-primary tracking-[0.5em] text-sm md:text-base mt-auto pt-12"
          >
            2021 — 2026
          </motion.p>
        </div>

        {/* Side pink action buttons (TG + VK) — only over the hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute bottom-5 right-5 md:bottom-8 md:right-8 z-30 flex flex-col gap-3"
        >
          <a
            href="https://t.me/ksenia_klimina_decor"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[0_8px_30px_rgba(228,82,124,0.45)] hover:scale-110 hover:shadow-[0_10px_40px_rgba(228,82,124,0.65)] transition-all duration-300"
            data-testid="link-telegram-hero"
          >
            <SiTelegram size={26} />
          </a>
          <a
            href="https://vk.ru/ksyuta_k"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ВКонтакте"
            className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[0_8px_30px_rgba(228,82,124,0.45)] hover:scale-110 hover:shadow-[0_10px_40px_rgba(228,82,124,0.65)] transition-all duration-300"
            data-testid="link-vk-hero"
          >
            <SiVk size={28} />
          </a>
        </motion.div>
      </section>

      {/* Below hero: page CTAs */}
      <section className="px-6 py-14 md:py-20 bg-background">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="max-w-sm mx-auto flex flex-col gap-3"
        >
          <Link href="/about">
            <button
              className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-forum text-base tracking-[0.22em] uppercase hover:border-muted-foreground/40 transition-all duration-200"
              data-testid="button-about"
            >
              Обо мне
            </button>
          </Link>
          <Link href="/portfolio">
            <button
              className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-forum text-base tracking-[0.22em] uppercase hover:border-muted-foreground/40 transition-all duration-200"
              data-testid="button-portfolio"
            >
              Портфолио
            </button>
          </Link>
          <Link href="/request">
            <button
              className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-forum text-base tracking-[0.22em] uppercase hover:border-muted-foreground/40 transition-all duration-200"
              data-testid="button-request"
            >
              Оставить заявку
            </button>
          </Link>
          <Link href="/calculator">
            <button
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-forum text-base tracking-[0.22em] uppercase hover:bg-primary/85 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
              data-testid="button-calculator"
            >
              Рассчитать стоимость
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Bottom contacts: all social icons + phone */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="max-w-sm mx-auto flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-forum uppercase tracking-[0.3em] text-foreground text-sm md:text-base mb-6"
          >
            Контакты
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            {allSocials.map(({ id, href, Icon, label }) => (
              <motion.a
                key={id}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-card border border-border flex items-center justify-center text-foreground transition-all duration-300 hover:scale-110 hover:border-primary/60 hover:text-primary hover:shadow-[0_0_20px_rgba(228,82,124,0.35)]"
                data-testid={`link-${id}`}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          {phoneRevealed ? (
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-card border border-border text-sm text-foreground hover:border-muted-foreground/40 transition-all"
              data-testid="link-phone"
            >
              <Phone size={14} className="text-muted-foreground" />
              <span>{PHONE}</span>
            </a>
          ) : (
            <button
              onClick={() => setPhoneRevealed(true)}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-card border border-border text-sm text-foreground hover:border-muted-foreground/40 transition-all cursor-pointer"
              data-testid="button-phone"
            >
              <Phone size={14} className="text-muted-foreground" />
              <span>Позвонить</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

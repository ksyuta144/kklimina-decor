import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp, SiTelegram, SiVk } from "react-icons/si";
import { Link } from "wouter";

const PHONE = "+7 (996) 104-09-63";
const PHONE_HREF = "tel:+79961040963";

const socialLinks = [
  { id: "whatsapp", href: "https://wa.me/79961040963", Icon: SiWhatsapp, label: "WhatsApp" },
  { id: "telegram", href: "https://t.me/ksenia_klimina_decor", Icon: SiTelegram, label: "Telegram" },
  { id: "instagram", href: "https://www.instagram.com/ksenia_klimina_decor?igsh=MzRlODBiNWFlZA==", Icon: SiInstagram, label: "Instagram" },
  { id: "vk", href: "https://vk.ru/ksyuta_k", Icon: SiVk, label: "ВКонтакте" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactsPage() {
  const [phoneRevealed, setPhoneRevealed] = useState(false);

  return (
    <div className="flex flex-col">
      {/* HERO with full photo + text overlay */}
      <section className="relative w-full h-[100svh] overflow-hidden flex flex-col">
        <img
          src="/hero-decor.jpeg"
          alt="Свадебный декор"
          className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
        />
        {/* darkening gradient for text legibility — darker top & bottom, soft band in middle */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/85" />
        <div className="absolute inset-x-0 top-1/3 h-1/3 bg-black/30 backdrop-blur-[1px]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Top text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="relative z-10 pt-14 md:pt-20 px-6 text-center"
        >
          <h1 className="font-forum text-white uppercase tracking-[0.16em] text-lg sm:text-2xl md:text-4xl drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)] leading-tight whitespace-nowrap">
            Свадебный декор <span className="text-primary mx-1">•</span> Уфа
          </h1>
        </motion.div>

        {/* Middle text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 gap-5 md:gap-7"
        >
          <p className="max-w-2xl mx-auto text-center text-white font-forum uppercase tracking-[0.1em] text-2xl sm:text-3xl md:text-5xl leading-[1.15] [text-shadow:_0_2px_12px_rgba(0,0,0,0.95),_0_0_30px_rgba(0,0,0,0.7)]">
            Не просто красивый декор.<br />
            Атмосфера, в которой чувствуется ваша история
          </p>
          <p className="max-w-xl mx-auto text-center text-white/85 font-sans text-sm sm:text-base md:text-lg leading-relaxed [text-shadow:_0_1px_8px_rgba(0,0,0,0.9)]">
            Создаём концептуальные свадьбы для пар, которым важны эмоции, глубина и ощущение «это точно про нас».
          </p>
        </motion.div>

        {/* Bottom year */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative z-10 pb-8 md:pb-14 px-6 text-center"
        >
          <p className="inline-block font-forum text-white uppercase tracking-[0.45em] text-xs sm:text-sm md:text-base px-5 py-2 rounded-full bg-black/55 backdrop-blur-sm">
            2021 — 2026
          </p>
        </motion.div>
      </section>

      {/* Below hero: name, socials, page CTAs */}
      <section className="px-6 py-14 md:py-20">
        <div className="max-w-sm mx-auto flex flex-col items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="font-forum text-3xl md:text-4xl text-foreground uppercase tracking-[0.18em]">
              Ксения <span className="text-primary">Климина</span>
            </h2>
            <div className="w-12 h-px bg-primary mx-auto mt-4 mb-4" />
            <p className="text-muted-foreground text-[11px] tracking-[0.3em] uppercase">
              Свадебный декоратор
            </p>
          </motion.div>

          {/* Circular social icons */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            {socialLinks.map(({ id, href, Icon, label }) => (
              <motion.a
                key={id}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-14 h-14 rounded-full bg-black border border-white/15 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(228,82,124,0.35)]"
                data-testid={`link-${id}`}
              >
                <Icon size={22} className="text-white" />
              </motion.a>
            ))}
          </motion.div>

          {/* Phone reveal — small pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-10"
          >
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
                data-testid="link-phone"
              >
                <Phone size={14} className="text-muted-foreground" />
                <span>Позвонить</span>
              </button>
            )}
          </motion.div>

          {/* Page CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full flex flex-col gap-3"
          >
            <Link href="/portfolio">
              <button
                className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-[0.2em] uppercase hover:border-muted-foreground/40 transition-all duration-200"
                data-testid="button-portfolio"
              >
                Портфолио
              </button>
            </Link>
            <Link href="/request">
              <button
                className="w-full py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm tracking-[0.2em] uppercase hover:border-muted-foreground/40 transition-all duration-200"
                data-testid="button-request"
              >
                Оставить заявку
              </button>
            </Link>
            <Link href="/calculator">
              <button
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-[0.2em] uppercase hover:bg-primary/85 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
                data-testid="button-calculator"
              >
                Рассчитать стоимость
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

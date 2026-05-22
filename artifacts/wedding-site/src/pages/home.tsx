import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp, SiTelegram, SiVk } from "react-icons/si";
import { Link } from "wouter";

const PHONE = "+7 (996) 104-09-63";
const PHONE_HREF = "tel:+79961040963";

const socialLinks = [
  {
    id: "instagram",
    label: "Инстаграм",
    href: "https://www.instagram.com/ksenia_klimina_decor?igsh=MzRlODBiNWFlZA==",
    Icon: SiInstagram,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/79961040963",
    Icon: SiWhatsapp,
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/ksenia_klimina_decor",
    Icon: SiTelegram,
  },
  {
    id: "vk",
    label: "ВКонтакте",
    href: "https://vk.ru/ksyuta_k",
    Icon: SiVk,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const btnNeutral =
  "flex items-center gap-4 w-full px-5 py-4 rounded-xl bg-card border border-border text-card-foreground font-medium text-sm transition-all duration-200 hover:shadow-lg hover:scale-[1.01] hover:border-muted-foreground/40";

export default function ContactsPage() {
  const [phoneRevealed, setPhoneRevealed] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 px-6">
      <motion.div
        className="w-full max-w-sm mx-auto"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={item} className="text-center mb-12">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-1 tracking-tight">
            Ксения
          </h1>
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-4 tracking-tight">
            Климина
          </h1>
          <div className="w-12 h-px bg-primary mx-auto mb-6" />
          <motion.div variants={item} className="flex justify-center mb-6">
            <img
              src="/photo.jpeg"
              alt="Ксения Климина"
              className="w-48 h-48 md:w-56 md:h-56 rounded-2xl object-cover object-top border border-border shadow-xl"
            />
          </motion.div>
          <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase mb-6">
            Свадебный декоратор · Уфа
          </p>
          <p className="text-foreground/70 font-serif text-lg italic leading-relaxed">
            Создаю атмосферные свадьбы, в которых каждая деталь рассказывает вашу историю
          </p>
        </motion.div>

        <div className="flex flex-col gap-3 mb-6">
          {/* Social links */}
          {socialLinks.map(({ id, label, href, Icon }) => (
            <motion.a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              className={btnNeutral}
              data-testid={`link-${id}`}
            >
              <Icon size={18} className="shrink-0 text-muted-foreground" />
              <span>{label}</span>
            </motion.a>
          ))}

          {/* Phone: click to reveal */}
          <motion.div variants={item}>
            {phoneRevealed ? (
              <a href={PHONE_HREF} className={btnNeutral} data-testid="link-phone">
                <Phone size={18} className="shrink-0 text-muted-foreground" />
                <span>{PHONE}</span>
              </a>
            ) : (
              <button
                onClick={() => setPhoneRevealed(true)}
                className={`${btnNeutral} cursor-pointer`}
                data-testid="link-phone"
              >
                <Phone size={18} className="shrink-0 text-muted-foreground" />
                <span>Позвонить</span>
              </button>
            )}
          </motion.div>
        </div>

        {/* Navigation buttons */}
        <motion.div variants={item} className="flex flex-col gap-3">
          <Link href="/portfolio">
            <button className={`${btnNeutral} justify-center`} data-testid="button-portfolio">
              Портфолио
            </button>
          </Link>
          <Link href="/request">
            <button className={`${btnNeutral} justify-center`} data-testid="button-request">
              Оставить заявку
            </button>
          </Link>
          <Link href="/calculator">
            <button
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide uppercase hover:bg-primary/85 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
              data-testid="button-calculator"
            >
              Рассчитать стоимость декора
            </button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

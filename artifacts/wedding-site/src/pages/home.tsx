import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SiInstagram, SiWhatsapp, SiTelegram, SiVk } from "react-icons/si";

const links = [
  {
    id: "instagram",
    label: "Instagram @ksenia_klimina_decor",
    href: "https://www.instagram.com/ksenia_klimina_decor?igsh=MzRlODBiNWFlZA==",
    Icon: SiInstagram,
    color: "hover:border-[#E1306C]/50 hover:text-[#E1306C]",
  },
  {
    id: "whatsapp",
    label: "Написать в WhatsApp",
    href: "https://wa.me/79961040963",
    Icon: SiWhatsapp,
    color: "hover:border-[#25D366]/50 hover:text-[#25D366]",
  },
  {
    id: "telegram",
    label: "Написать в Telegram",
    href: "https://t.me/ksenia_klimina_decor",
    Icon: SiTelegram,
    color: "hover:border-[#2AABEE]/50 hover:text-[#2AABEE]",
  },
  {
    id: "vk",
    label: "ВКонтакте",
    href: "https://vk.ru/ksyuta_k",
    Icon: SiVk,
    color: "hover:border-[#0077FF]/50 hover:text-[#0077FF]",
  },
  {
    id: "phone",
    label: "+7 (996) 104-09-63",
    href: "tel:+79961040963",
    Icon: Phone,
    color: "hover:border-primary/50 hover:text-primary",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function ContactsSection() {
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
              className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover object-top border-2 border-primary/30 shadow-xl"
            />
          </motion.div>
          <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase mb-6">
            Свадебный декоратор · Уфа
          </p>
          <p className="text-foreground/70 font-serif text-lg italic leading-relaxed">
            Создаю атмосферные свадьбы, в которых каждая деталь рассказывает вашу историю
          </p>
        </motion.div>

        <div className="flex flex-col gap-3 mb-8">
          {links.map(({ id, label, href, Icon, color }) => (
            <motion.a
              key={id}
              href={href}
              target={id !== "phone" ? "_blank" : undefined}
              rel="noopener noreferrer"
              variants={item}
              className={`flex items-center gap-4 w-full px-5 py-4 rounded-xl bg-card border border-card-border text-card-foreground font-medium text-sm transition-all duration-200 hover:shadow-lg hover:scale-[1.01] ${color}`}
              data-testid={`link-${id}`}
            >
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>
            </motion.a>
          ))}
        </div>

        <motion.div variants={item} className="flex flex-col gap-3">
          <button
            onClick={() => {
              const el = document.getElementById("calculator");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-sm tracking-wide uppercase hover:bg-primary/85 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20"
            data-testid="button-calculator"
          >
            Рассчитать стоимость декора
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("portfolio");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="w-full py-4 rounded-xl bg-card border border-card-border text-card-foreground font-medium text-sm tracking-wide uppercase hover:border-primary/40 transition-all duration-200"
            data-testid="button-portfolio"
          >
            Портфолио и заявка
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

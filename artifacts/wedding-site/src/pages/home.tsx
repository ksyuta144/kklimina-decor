import { motion } from "framer-motion";
import { Link } from "wouter";
import { Phone, Mail } from "lucide-react";
import { SiInstagram, SiWhatsapp, SiTelegram } from "react-icons/si";

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const links = [
    {
      id: "instagram",
      label: "Instagram @bless_wedding_ufa",
      href: "https://www.instagram.com/bless_wedding_ufa",
      icon: <SiInstagram className="w-5 h-5" />,
      primary: false
    },
    {
      id: "whatsapp",
      label: "Написать в WhatsApp",
      href: "https://wa.me/79000000000",
      icon: <SiWhatsapp className="w-5 h-5" />,
      primary: false
    },
    {
      id: "telegram",
      label: "Написать в Telegram",
      href: "https://t.me/username",
      icon: <SiTelegram className="w-5 h-5" />,
      primary: false
    },
    {
      id: "phone",
      label: "+7 (900) 000-00-00",
      href: "tel:+79000000000",
      icon: <Phone className="w-5 h-5" />,
      primary: false
    },
    {
      id: "email",
      label: "ksyuta144@gmail.com",
      href: "mailto:ksyuta144@gmail.com",
      icon: <Mail className="w-5 h-5" />,
      primary: false
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center py-16 px-4 pb-24 md:pb-16 bg-background">
      <motion.div 
        className="w-full max-w-md mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h1 className="text-4xl font-serif text-foreground mb-2">Ксения Климина</h1>
          <p className="text-muted-foreground uppercase tracking-widest text-xs mb-6">Свадебный декоратор · Уфа</p>
          <p className="text-foreground/80 font-medium italic font-serif text-lg leading-relaxed">
            "Создаю атмосферные свадьбы, в которых каждая деталь рассказывает вашу историю"
          </p>
        </motion.div>

        <div className="flex flex-col gap-4 mb-12">
          {links.map((link) => (
            <motion.a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className="flex items-center justify-center gap-3 w-full p-4 rounded-2xl bg-card border border-card-border shadow-sm hover:shadow-md hover:bg-secondary/50 transition-all text-card-foreground font-medium"
              data-testid={`link-${link.id}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </motion.a>
          ))}
        </div>

        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <Link 
            href="/calculator"
            className="flex items-center justify-center w-full p-4 rounded-2xl bg-primary text-primary-foreground shadow-md hover:bg-primary/90 transition-all font-medium text-center"
            data-testid="button-calculator"
          >
            Рассчитать стоимость декора
          </Link>
          
          <Link 
            href="/about"
            className="flex items-center justify-center w-full p-4 rounded-2xl bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 transition-all font-medium text-center border border-border"
            data-testid="button-about"
          >
            Посмотреть портфолио и оставить заявку
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

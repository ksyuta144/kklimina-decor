import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone, Images, Calculator, User } from "lucide-react";

const MENU_ITEMS = [
  { id: "contacts", label: "Контакты", Icon: Phone },
  { id: "contacts", label: "Обо мне", Icon: User },
  { id: "portfolio", label: "Портфолио", Icon: Images },
  { id: "calculator", label: "Калькулятор", Icon: Calculator },
];

function scrollToSection(id: string, onClose?: () => void) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  onClose?.();
}

function useActiveSection() {
  const [active, setActive] = useState("contacts");
  useEffect(() => {
    const ids = ["contacts", "portfolio", "calculator"];
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);
  return active;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
    function handleClick(e: MouseEvent) {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  return (
    <>
      {/* Desktop: fixed left sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-48 flex-col z-50 bg-sidebar border-r border-sidebar-border">
        {/* Logo */}
        <div className="px-4 pt-5 pb-4 border-b border-sidebar-border flex items-center gap-2">
          <img
            src="/logo.jpeg"
            alt="Klimina Decor Studio"
            className="h-14 w-auto object-contain"
          />
        </div>

        {/* Hamburger button */}
        <div className="p-3 pt-5">
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 w-full px-3 py-3 rounded-lg text-sm font-medium tracking-wide uppercase text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-all duration-200"
            aria-label="Открыть меню"
          >
            <Menu size={16} />
            <span className="text-xs">Меню</span>
          </button>
        </div>

        <div className="px-5 pb-6 mt-auto text-xs text-muted-foreground">
          <p>Уфа, Башкортостан</p>
        </div>
      </aside>

      {/* Mobile: top bar with logo + hamburger */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-sidebar border-b border-sidebar-border flex items-center justify-between px-4 h-14">
        <img
          src="/logo.jpeg"
          alt="Klimina Decor Studio"
          className="h-9 w-auto object-contain"
        />
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Открыть меню"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Mobile top-bar spacer */}
      <div className="md:hidden h-14" />

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm" aria-hidden="true" />
      )}

      {/* Slide-in drawer */}
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-[70] flex flex-col shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-sidebar-border">
          <img
            src="/logo.jpeg"
            alt="Klimina Decor Studio"
            className="h-12 w-auto object-contain"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Закрыть меню"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-4 flex-1 pt-6">
          {MENU_ITEMS.map(({ id, label, Icon }, idx) => (
            <button
              key={`${id}-${idx}`}
              onClick={() => scrollToSection(id, () => setOpen(false))}
              className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-lg text-sm font-medium tracking-wide uppercase transition-all duration-200 cursor-pointer${active === id ? " bg-primary/15 text-primary" : " text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"}`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="px-5 pb-6 text-xs text-muted-foreground border-t border-sidebar-border pt-4">
          <p className="font-medium text-foreground/70">Ксения Климина</p>
          <p className="mt-1">Свадебный декоратор · Уфа</p>
        </div>
      </div>
    </>
  );
}

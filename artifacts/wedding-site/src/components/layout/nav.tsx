import { useState, useEffect } from "react";
import { Phone, Images, Calculator } from "lucide-react";

const NAV_ITEMS = [
  { id: "contacts", label: "Контакты", Icon: Phone },
  { id: "portfolio", label: "Портфолио", Icon: Images },
  { id: "calculator", label: "Калькулятор", Icon: Calculator },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function useActiveSection() {
  const [active, setActive] = useState("contacts");
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);
  return active;
}

export function Nav() {
  const active = useActiveSection();

  return (
    <>
      {/* Desktop: fixed left sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-48 flex-col z-50 bg-sidebar border-r border-sidebar-border">
        <div className="px-5 pt-8 pb-6 border-b border-sidebar-border">
          <p className="font-serif text-xl text-foreground leading-tight">Ксения</p>
          <p className="font-serif text-xl text-foreground leading-tight">Климина</p>
          <p className="text-[10px] text-muted-foreground mt-2 tracking-widest uppercase">Декоратор · Уфа</p>
        </div>
        <nav className="flex flex-col gap-1 p-3 flex-1 pt-6">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm font-medium tracking-wide uppercase transition-all duration-200 cursor-pointer select-none${active === id ? " bg-primary/15 text-primary" : " text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"}`}
              data-testid={`nav-${id}`}
            >
              <Icon size={15} />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </nav>
        <div className="px-5 pb-6 text-xs text-muted-foreground">
          <p>Уфа, Башкортостан</p>
        </div>
      </aside>

      {/* Mobile: fixed bottom bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-sidebar border-t border-sidebar-border flex">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors${active === id ? " text-primary" : " text-muted-foreground"}`}
            data-testid={`nav-mobile-${id}`}
          >
            <Icon size={18} />
            <span className="text-[10px] font-medium tracking-wide uppercase">{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}

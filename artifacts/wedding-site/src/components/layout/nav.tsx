import { Link, useLocation } from "wouter";

export function Nav() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Главная" },
    { href: "/calculator", label: "Калькулятор" },
    { href: "/about", label: "Портфолио и заявка" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl font-medium tracking-tight text-foreground transition-opacity hover:opacity-80">
          Ксения Климина
        </Link>
        
        <div className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
              data-testid={`nav-link-${link.href.replace('/', '') || 'home'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        
        {/* Mobile Nav */}
        <div className="flex md:hidden gap-4 overflow-x-auto pb-1 absolute bottom-0 left-0 w-full px-4 translate-y-[100%] bg-background border-b shadow-sm">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-xs font-medium whitespace-nowrap py-3 transition-colors ${location === link.href ? "text-primary border-b-2 border-primary" : "text-muted-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

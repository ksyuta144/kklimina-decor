import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/80 py-8 px-6 md:ml-48">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="text-center md:text-left space-y-1">
            <p className="font-medium text-foreground/70">
              ИП Климина Ксения Алексеевна
            </p>
            <p>ИНН: 027700410569 · ОГРНИП: 324028000031668</p>
            <p>450522, Республика Башкортостан, Уфимский район, с. Зубово, ул. Сельская, д. 13</p>
            <p>kkseniaklimina@yandex.ru</p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1">
            <Link href="/privacy">
              <span className="text-primary hover:underline cursor-pointer text-xs">
                Политика конфиденциальности
              </span>
            </Link>
            <p>© {new Date().getFullYear()} Ксения Климина · Свадебный декоратор, Уфа</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

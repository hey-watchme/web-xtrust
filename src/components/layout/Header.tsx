import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule/70 bg-white/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo_xtrust_black.svg"
            alt="XTRUST"
            width={120}
            height={28}
            priority
            className="h-7 w-auto"
          />
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-ink-soft lg:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="#contact" variant="secondary" size="md">
            資料請求
          </Button>
          <Button href="#contact" variant="primary" size="md" className="hidden sm:inline-flex">
            無料デモを予約
          </Button>
        </div>
      </Container>
    </header>
  );
}

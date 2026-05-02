import { Phone, Clock, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export function UtilBar() {
  return (
    <div className="hidden border-b border-rule bg-bg-soft text-xs text-muted md:block">
      <Container className="flex h-9 items-center justify-between">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-brand" />
            <span className="font-semibold text-ink-soft">{site.phone}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {site.hours}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 hover:text-brand"
          >
            <Mail className="h-3.5 w-3.5" />
            {site.email}
          </a>
          <a href="#contact" className="hover:text-brand">
            お問い合わせ
          </a>
        </div>
      </Container>
    </div>
  );
}

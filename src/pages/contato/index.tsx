import { usePageMeta } from "../../hooks/use-page-meta";
import { Clock, Mail } from "lucide-react";

import { SectionHeading } from "../../components/common/section-heading";
import { WhatsAppButton } from "../../components/common/whatsapp-button";
import { siteConfig } from "../../lib/site-config";
import { QuoteForm } from "./quote-form";

function Contato() {
  usePageMeta({
    title: "Contato",
    description: "Conte o seu momento e receba uma proposta. A conversa continua pelo WhatsApp.",
  });

  return (
    <section className="section-shell py-16 sm:py-24">
      <SectionHeading
        as="h1"
        eyebrow="Contato"
        title="Conte o seu momento e receba uma proposta"
        description="Preencha o formulário e a conversa continua pelo WhatsApp, com a sua mensagem já pronta."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <QuoteForm />

        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-white/10 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Prefere falar agora?
            </h2>
            <p className="mt-3 text-sm text-ink-muted">
              Chame a gente direto pelo WhatsApp.
            </p>
            <WhatsAppButton variant="outline" className="mt-5 w-full" />
          </div>

          <div className="rounded-2xl border border-white/10 p-6">
            <ul className="flex flex-col gap-4 text-sm text-ink-muted">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{siteConfig.officeHours}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Contato;
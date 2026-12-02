import { Check } from "lucide-react";

import { WhatsAppButton } from "../../components/common/whatsapp-button";
import type { ServiceCategory } from "../../lib/site-config";

type ServiceCategoryBlockProps = {
    service: ServiceCategory;
};

export function ServiceCategoryBlock({ service }: ServiceCategoryBlockProps) {
    const Icon = service.icon;

    return (
        <article
            id={service.id}
            className="grid scroll-mt-28 gap-8 rounded-2xl border border-white/10 p-7 sm:p-8 lg:grid-cols-2 lg:p-10"
        >
            <div>
                <span className="grid size-12 place-items-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold">{service.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {service.description}
                </p>
                <WhatsAppButton subject={service.title} variant="outline" className="mt-6">
                    Falar sobre este serviço
                </WhatsAppButton>
            </div>

            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                    O que está incluído
                </h3>
                <ul className="mt-5 flex flex-col gap-3 text-sm text-ink-foreground/90">
                    {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl } from "../../lib/whatsapp";

export function FloatingWhatsAppButton() {
    return (
        <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale pelo WhatsApp"
            className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 sm:bottom-8 sm:right-8"
        >
            <MessageCircle className="size-7" aria-hidden="true" />
        </a>
    );
}
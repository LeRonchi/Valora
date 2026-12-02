import type { ReactNode } from "react";

import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { buttonClasses, type ButtonVariant } from "./button-styles";

type WhatsAppButtonProps = {
    subject?: string;
    lines?: string[];
    variant?: ButtonVariant;
    className?: string;
    children?: ReactNode;
};

export function WhatsAppButton({
    subject,
    lines,
    variant = "gold",
    className,
    children = "Fale pelo WhatsApp",
}: WhatsAppButtonProps) {
   return (
        <a
            href={buildWhatsAppUrl({ subject, lines })}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses(variant, className)}
        >
            {children}
        </a>
    );
}
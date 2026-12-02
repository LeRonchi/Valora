import {siteConfig} from "./site-config";

type WhatsAppOptions = {
    /** Assunto da conversa. Ex.: "Simples Nacional". */
    subject?: string;
    /** Linhas extras no fim da mensagem (usadas depois pelo formulário). */
    lines?: string[];
};

const DEFAULT_GREETING =
    "Olá! Vim pelo site da Valora e gostaria de falar sobre contabilidade.";

export function buildWhatsAppMessage({ subject, lines = [] }: WhatsAppOptions = {}) {
    const header = subject
        ? `Olá! Vim pelo site da Valora e gostaria de falar sobre: ${subject}.`
    : DEFAULT_GREETING;

    return [header, ...lines].filter((line) => line.trim().length > 0).join("\n");
}

export function buildWhatsAppUrl(options: WhatsAppOptions = {}) {
    const message = buildWhatsAppMessage(options);
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

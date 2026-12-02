import { cn } from "../../lib/utils";

const variants = {
    gold: "border border-transparent bg-primary text-primary-foreground hover:opacity-90",
    outline: "border border-primary/60 text-primary hover:bg-primary/10",
};

export type ButtonVariant = keyof typeof variants;

/** Devolve as classes de um botão. Usada por <Button> e <WhatsAppButton>. */
export function buttonClasses(variant: ButtonVariant = "gold", className?: string) {
    return cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-9 py-3 font-semibold transition-colors",
        variants[variant],
        className,
    );
}
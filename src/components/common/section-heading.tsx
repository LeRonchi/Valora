import { cn } from "../../lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
        {eyebrow}
      </span>
      <Tag className="mt-4 font-display text-3xl font-bold">{title}</Tag>
      {description && <p className="mt-3 text-ink-muted">{description}</p>}
    </div>
  );
}
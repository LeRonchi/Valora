import type { Founder } from "../../lib/site-config";

type FounderCardProps = {
  founder: Founder;
  /** Mostra formação e experiência (usado na página Sobre). */
  detailed?: boolean;
};

export function FounderCard({ founder, detailed = false }: FounderCardProps) {
  return (
    <li className="flex gap-5 rounded-2xl border border-white/10 p-6">
      <span
        aria-hidden="true"
        className="grid size-16 shrink-0 place-items-center rounded-full bg-primary/15 font-display text-lg font-bold text-primary"
      >
        {founder.initials}
      </span>

      <div>
        <h3 className="font-display text-lg font-bold">{founder.name}</h3>
        <p className="text-sm font-medium text-primary">{founder.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{founder.bio}</p>

        {detailed && (
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <div>
              <dt className="font-semibold">Formação</dt>
              <dd className="text-ink-muted">{founder.education}</dd>
            </div>
            <div>
              <dt className="font-semibold">Experiência</dt>
              <dd className="text-ink-muted">{founder.experience}</dd>
            </div>
          </dl>
        )}
      </div>
    </li>
  );
}
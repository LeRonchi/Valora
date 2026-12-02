import { Link } from "react-router-dom";

import type { ServiceCategory } from "../../lib/site-config";

type ServiceCardProps = {
  service: ServiceCategory;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <li className="flex flex-col rounded-2xl border border-white/10 p-6">
      <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>

      <h3 className="mt-5 font-display text-xl font-bold text-primary">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm text-ink-muted">{service.summary}</p>

      <Link
        to={`/servicos#${service.id}`}
        className="mt-5 text-sm font-semibold text-primary hover:underline"
      >
        Ver detalhes
      </Link>
    </li>
  );
}
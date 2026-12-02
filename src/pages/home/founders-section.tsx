import { FounderCard } from "../../components/common/founder-card";
import { SectionHeading } from "../../components/common/section-heading";
import { founders } from "../../lib/site-config";

export function FoundersSection() {
  return (
    <section className="section-shell py-16 sm:py-24">
      <SectionHeading
        eyebrow="Quem atende você"
        title="Duas contadoras, atendimento de ponta a ponta"
        description="Você conversa direto com quem conhece a sua empresa e responde pelo trabalho."
      />

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {founders.map((founder) => (
          <FounderCard key={founder.name} founder={founder} />
        ))}
      </ul>
    </section>
  );
}
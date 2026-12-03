import { usePageMeta } from "../../hooks/use-page-meta";
import { ImageIcon } from "lucide-react";

import { FounderCard } from "../../components/common/founder-card";
import { SectionHeading } from "../../components/common/section-heading";
import { FinalCta } from "../../components/sections/final-cta";
import { founders, methodology, siteConfig, values } from "../../lib/site-config";

function Sobre() {
  usePageMeta({
    title: "Sobre nós",
    description:
      "Conheça as contadoras, os valores e o jeito de atender da Valora Contabilidade Digital.",
  });

  return (
    <>
      {/* Propósito e valores */}
      <section className="section-shell py-16 sm:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Sobre nós"
          title="Contabilidade feita por quem atende você"
          description="Nosso propósito é tirar o peso da burocracia contábil das costas de quem empreende, para você focar no seu negócio com segurança."
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <li key={value.title} className="rounded-2xl border border-white/10 p-6">
                <span className="grid size-11 place-items-center rounded-full bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {value.description}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Fundadoras */}
      <section className="border-y border-white/10 bg-white/[0.03] py-16 sm:py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Quem somos"
            title="As contadoras por trás da Valora"
            description="Conheça a formação e a experiência de quem cuida da sua empresa."
          />

          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {founders.map((founder) => (
              <FounderCard key={founder.name} founder={founder} detailed />
            ))}
          </ul>
        </div>
      </section>

      {/* Metodologia */}
      <section className="section-shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="Como atendemos"
          title="Do primeiro contato à rotina mensal"
          description="Um caminho simples, sem surpresas."
        />

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {methodology.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-white/10 p-6">
              <span className="font-display text-3xl font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Registro profissional e imagem institucional */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Registro profissional
            </h3>
            <p className="mt-4 font-display text-lg font-bold">
              {siteConfig.professionalRegistration}
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Trabalho técnico conduzido por profissionais registradas no Conselho Regional
              de Contabilidade.
            </p>
          </div>

          <div className="grid min-h-40 place-items-center rounded-2xl border border-dashed border-primary/40 p-6 text-center text-sm text-ink-muted">
            <div className="flex flex-col items-center gap-2">
              <ImageIcon className="size-6 text-primary" aria-hidden="true" />
              <span>Espaço reservado para a imagem institucional</span>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

export default Sobre;
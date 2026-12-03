import { usePageMeta } from "../../hooks/use-page-meta";
import { Button } from "../../components/common/button";
import { SectionHeading } from "../../components/common/section-heading";
import { serviceCategories } from "../../lib/site-config";
import { ServiceCategoryBlock } from "./service-category-block";

function Servicos() {
  usePageMeta({
    title: "Serviços",
    description:
      "Contabilidade para MEI, Simples Nacional e Lucro Presumido, além de abertura, regularização e consultoria.",
  });

  return (
    <>
      <section className="section-shell py-16 sm:py-24">
        <SectionHeading
          as="h1"
          eyebrow="Serviços"
          title="Cada empresa no seu momento"
          description="Nos adaptamos à fase do seu negócio, do MEI ao Lucro Presumido. A lista abaixo pode ser ajustada conforme os serviços efetivamente contratados."
        />

        <div className="mt-12 flex flex-col gap-6">
          {serviceCategories.map((service) => (
            <ServiceCategoryBlock key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="section-shell pb-16 sm:pb-24">
        <div className="rounded-3xl border border-primary/30 bg-primary/10 px-6 py-12 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl text-balance font-display text-2xl font-bold sm:text-3xl">
            Não sabe qual é o seu enquadramento?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">
            Tudo bem. Converse com a gente antes de decidir: entendemos o seu caso e
            explicamos as opções com clareza.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/contato">Solicite um orçamento</Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Servicos;
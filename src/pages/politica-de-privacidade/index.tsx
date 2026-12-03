import { usePageMeta } from "../../hooks/use-page-meta";
import { SectionHeading } from "../../components/common/section-heading";
import { policyLastUpdated, policySections } from "./policy-sections";

function Privacidade() {
  usePageMeta({
    title: "Política de Privacidade",
    description: "Saiba quais dados este site trata e quais são os seus direitos.",
  });

  return (
        <section className="section-shell py-16 sm:py-24">
            <SectionHeading
                as="h1"
                eyebrow="Privacidade"
                title="Política de Privacidade"
                description="Entenda, de forma simples, quais dados este site trata e por quê."
            />
            <p className="mt=4 text-sm text-ink-muted">
                Última atualização: {policyLastUpdated}
            </p>

            <div className="mt-10 flex max-w-3xl flex-col gap-10">
                {policySections.map((section) => (
                    <section key={section.title}>
                        <h2 className="font-display text-xl font-bold">{section.title}</h2>
                        {section.paragraphs.map((paragraph) => (
                            <p
                                key={paragraph}
                                className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </section>
                ))}
            </div>
        </section>
    );
}

export default Privacidade;
import { usePageMeta } from "../../hooks/use-page-meta";
import { Link } from "react-router-dom";
import { SectionHeading } from "../../components/common/section-heading";

function NotFound() {
  usePageMeta({
    title: "Página não encontrada",
    description: "O endereço que você tentou abrir não existe.",
  });

  return (
    <section className="section-shell py-16 sm:py-24">
      <SectionHeading
        as="h1"
        eyebrow="Erro 404"
        title="Página não encontrada"
        description="O endereço que você tentou abrir não existe."
      />
      <Link
        to="/"
        className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
      >
        Voltar para o início
      </Link>
    </section>
  );
}

export default NotFound;
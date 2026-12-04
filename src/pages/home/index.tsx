import { StructuredData } from "../../components/common/structured-data";
import { FaqSection } from "./faq-section";
import { FinalCta } from "../../components/sections/final-cta";
import { FoundersSection } from "./founders-section";
import { Hero } from "./hero";
import { ServicesPreview } from "./services-preview";
import { WhyValora } from "./why-valora";
import { usePageMeta } from "../../hooks/use-page-meta";
import { siteConfig } from "../../lib/site-config";

function Home() {
    usePageMeta({ description: siteConfig.description });

    return (
        <>
            <StructuredData />
            <Hero />
            <ServicesPreview />
            <WhyValora />
            <FoundersSection/>
            <FaqSection />
            <FinalCta />
        </>
    );
}

export default Home;
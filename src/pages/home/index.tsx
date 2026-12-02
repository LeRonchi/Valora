import { FaqSection } from "./faq-section";
import { FinalCta } from "../../components/sections/final-cta";
import { FoundersSection } from "./founders-section";
import { Hero } from "./hero";
import { ServicesPreview } from "./services-preview";
import { WhyValora } from "./why-valora";

function Home() {
    return (
        <>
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
import PageHero from "../../components/PageHero";

export default function SectionOne() {
    return (
        <PageHero
            eyebrow="SERVICES"
            // breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
            whiteTitle={`Services that take AI from `}
            greyTitle={`assessment to production`}
            lead={
                <p className="text-[#FFFFFF8C]">
                    {"Every KAISPE service maps to a stage of our AI Adoption Framework. Start with an honest readiness picture, then build the agents and Copilot experiences that turn it into measurable business impact — all on Microsoft AI."}
                </p>
            }
        />
    );
}
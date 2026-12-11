import PageHero from "../../../components/PageHero";
import { ArrowLink } from "../../../components/ArrowLink";
import { agents } from "../../../site-data";

export default function SectionOne() {
    const example =
        agents.find((a) => a.slug === "kspquotenexus") ??
        agents.find((a) => a.service === "copilot-implementation");
    return (
        <PageHero
            eyebrow="SERVICES · COPILOT IMPLEMENTATION"
            // breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Copilot Implementation" }]}
            whiteTitle={`Copilot `}
            greyTitle={`Implementation`}
            lead={
                <p className="text-[#FFFFFF8C]">
                    {"Out-of-the-box Copilot is a starting point. KAISPE builds custom Copilot experiences tailored to your configuration of Dynamics 365 or Oracle NetSuite — built with Copilot Studio and Azure AI Foundry, inheriting the security and access controls you already govern."}
                </p>
            }
        >
            <ArrowLink href="/contact-us?intent=copilot" className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">Talk to Us About Copilot</ArrowLink>
            <ArrowLink href={`/solutions/ai-agents/${example.slug}`} variant="outline" className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]">
                {`See ${example.name}`}
            </ArrowLink>
        </PageHero>
    );
}
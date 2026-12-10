import PageHero from "../../../components/PageHero";
import { ArrowLink } from "../../../components/ArrowLink";

export default function SectionOne() {
    return (
        <PageHero
            eyebrow="SERVICES · AI AGENT IMPLEMENTATION"
            // breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "AI Agent Implementation" }]}
            whiteTitle={`AI Agent `}
            greyTitle={`Implementation`}
            lead={
                <p className="text-[#FFFFFF8C]">
                    {"Custom B2B AI agents, designed and deployed for the business process you need automated. Each agent is task-specific, embedded in a system your team already uses, and built on Microsoft's secure AI stack."}
                </p>
            }
            
        >
            <ArrowLink href="/contact-us?intent=agent" className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">Talk to Us About AI Agent Implementation</ArrowLink>
            <ArrowLink href="/solutions/try-an-agent" variant="outline" className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]">
                Try an Agent
            </ArrowLink>
        </PageHero>
    );
}
import PageHero from "../../../components/PageHero";
import {ArrowLink} from "../../../components/ArrowLink";

export default function SectionOne() {
    return (
        <PageHero
        eyebrow="SERVICES · AI READINESS ASSESSMENT"
        // breadcrumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "AI Readiness Assessment" }]}
        whiteTitle={`AI Readiness `}
        greyTitle={`Assessment`}
        lead={
          <p className="text-[#FFFFFF8C]">
            {"Before any agent is designed or Copilot is built, KAISPE evaluates your AI readiness across seven pillars — a framework built on Microsoft's recommended model for enterprise AI adoption. It's the input that shapes everything we design afterward."}
          </p>
        }
      >
        <ArrowLink href="/contact-us?intent=assessment" className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">Book a Readiness Assessment</ArrowLink>
        <ArrowLink href="/approach" variant="outline" className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]">
          Read our approach
        </ArrowLink>
      </PageHero>
    );
}
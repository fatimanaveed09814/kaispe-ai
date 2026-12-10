import Section from "../../components/Section";
import { ArrowLink } from "../../components/ArrowLink";

const pillars = [
    "Business Strategy",
    "Organization and Culture",
    "AI Strategy and Experience",
    "Data Foundations",
    "AI Governance and Security",
    "Infrastructure for AI",
    "Model Management",
];

export default function SectionFive() {
    return (
        <Section
            tone="muted"
            eyebrow="READINESS"
            whiteTitle={"It Starts with Knowing "}
            greyTitle={"Where You Stand"}
            introPlacement="right"
            intro={
                <>
                    <p className="text-[#00000080]">
                        {"Before any agent is designed or Copilot is built, KAISPE evaluates a customer's AI readiness across seven pillars — a framework built on Microsoft's recommended model for enterprise AI adoption."}
                    </p>

                </>
            }
        >
            <p className="text-[#00000080] mb-6">
                {"This assessment isn't a formality — it's the input that shapes everything KAISPE designs afterward. Skipping it is the single most common reason AI initiatives underperform."}
            </p>
            <ul className="flex flex-wrap gap-3">
                {pillars.map((p, i) => (
                    <li key={p} className="inline-flex items-center gap-3 rounded-full border border-foreground/15 bg-background px-5 py-3">
                        <span className="font-mono text-xs text-[#00000059]">0{i + 1}</span>
                        <span className="text-[#111111]">{p}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-12">
                <ArrowLink href="/services/ai-readiness-assessment" variant="text" className="text-[#111111] hover:text-[#111111]/80">
                    {"See how KAISPE's AI Readiness Assessment works"}
                </ArrowLink>
            </div>
        </Section>
    );
}
import Section from "../../../components/Section";

const deliverables = [
    { title: "Readiness scorecard", description: "A maturity rating for each of the seven pillars, with evidence behind every score." },
    { title: "Gap analysis", description: "The specific structural blockers likely to stall AI adoption, and what it takes to close them." },
    { title: "Prioritized use cases", description: "The business processes where an AI agent or Copilot will have the most measurable impact." },
    { title: "Adoption roadmap", description: "A sequenced plan that feeds directly into the Design stage of the KAISPE AI Adoption Framework." },
];

export default function SectionThree() {
    return (
        <Section tone="muted" eyebrow="DELIVERABLES" whiteTitle={`What you `} greyTitle={`walk away with`}>
            <ul className="grid md:grid-cols-2 gap-4">
                {deliverables.map((d) => (
                    <li key={d.title} className="rounded-2xl bg-[#00000006] border border-[#00000026] p-8">
                        <h3 className="text-2xl font-medium text-[#111111]">{d.title}</h3>
                        <p className="mt-3 text-[#00000080] leading-relaxed">{d.description}</p>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
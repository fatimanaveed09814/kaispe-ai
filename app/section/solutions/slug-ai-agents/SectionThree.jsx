import Section from "../../../components/Section";


export default function SectionThree({ agent }) {
    return (
        <Section tone="muted" eyebrow="BEFORE" whiteTitle={`The Problem `} greyTitle={`It Solves`} intro={<p className="text-[#00000080]">{agent.problemIntro}</p>}>
            <ul className="grid md:grid-cols-2 gap-4">
                {agent.problems.map((p, i) => (
                    <li key={p} className="flex gap-4 rounded-2xl bg-background border border-[#00000026] p-6">
                        <span className="font-mono text-sm text-[#00000059] pt-1">{String(i + 1).padStart(2, "0")}</span>
                        <span className="leading-relaxed text-[#00000090]">{p}</span>
                    </li>
                ))}
            </ul>
            <p className="mt-12 max-w-3xl text-lg leading-relaxed text-[#00000080]">{agent.problemOutro}</p>
        </Section>
    );
}
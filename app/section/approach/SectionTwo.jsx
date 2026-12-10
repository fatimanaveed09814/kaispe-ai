import Section from "../../components/Section";
import NumberedList from "../../components/NumberedList";

const blockers = [
    { title: "No clear AI strategy", description: "Pilots get built without a defined business outcome, so they stay pilots." },
    { title: "Weak data foundations", description: "AI is only as reliable as the data it draws from, and most enterprise data isn't organized for it yet." },
    { title: "Missing governance and security guardrails", description: "Without them, AI initiatives stall in legal and compliance review — or worse, launch without oversight." },
    { title: "Cultural resistance", description: "Teams that aren't prepared for AI-augmented workflows tend to under-adopt or work around new tools." },
    { title: "Tool sprawl", description: "Stitching together point solutions from multiple vendors creates integration debt that slows every future AI initiative down." },
];

export default function SectionTwo() {
    return (
        <Section
            eyebrow="THE PROBLEM"
            whiteTitle={"Why Most AI "}
            greyTitle={"Adoption Efforts Stall"}
            intro={
                <>
                    <p className="text-[#00000080]">
                        {"Enterprises rarely struggle with AI because the underlying models aren't capable enough. They struggle because of what surrounds the model: unclear ownership, ungoverned data, fragmented tooling, and organizations that haven't defined what \"AI-ready\" actually means for them."}
                    </p>
                </>
            }
        >
            <NumberedList items={blockers} />
            <p className="mt-12 max-w-3xl text-lg leading-relaxed text-[#00000080]">
                {"KAISPE's approach to AI adoption addresses these blockers directly, before implementation begins — not after a stalled project forces the conversation."}
            </p>
        </Section>
    );
}
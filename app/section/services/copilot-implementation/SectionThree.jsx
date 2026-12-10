import Section from "../../../components/Section";
import { ArrowLink } from "../../../components/ArrowLink";
import { agents } from "../../../data.json";

export default function SectionThree() {
    const example =
        agents.find((a) => a.slug === "kspquotenexus") ??
        agents.find((a) => a.service === "copilot-implementation");
    return (
        <Section
        tone="muted"
        eyebrow="EXAMPLE"
        whiteTitle={`We've built `}
        greyTitle={`${example.name}`}
        intro={<p className="text-[#00000080]">{example.summary}</p>}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <ArrowLink href={`/solutions/ai-agents/${example.slug}`} className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">{`Learn more about ${example.name}`}</ArrowLink>
          <ArrowLink href={`/solutions/try-an-agent?agent=${example.slug}`} className="text-white hover:bg-[#111111] border border-[#11111126]">
            {`Try ${example.name}`}
          </ArrowLink>
        </div>
      </Section>
    );
}
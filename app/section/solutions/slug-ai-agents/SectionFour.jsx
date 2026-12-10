import Section from "../../../components/Section";
import { ArrowLink } from "../../../components/ArrowLink";

export default function SectionFour({ agent, tryHref }) {
    return (
        <Section
            tone="inverse"
            eyebrow="LIVE DEMO"
            whiteTitle={`See It `}
            greyTitle={`In Action`}
            intro={
                <p className="text-[#FFFFFF8C]">{`The fastest way to understand ${agent.name} is to use it. Try a live, sandboxed demo — no setup required.`}</p>
            }
        >
            <ArrowLink
                href={tryHref}
                className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#111111] hover:bg-[#FFFFFF]/80 rounded-full h-14 px-8"
            >
                {`Try ${agent.name}`}
            </ArrowLink>
        </Section>
    );
}
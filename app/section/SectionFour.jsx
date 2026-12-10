import Section from "../components/Section";
import FrameworkStages from "../components/FrameworkStages";


export default function SectionFour() {
    return (
        <Section
            eyebrow="THE KAISPE AI ADOPTION FRAMEWORK"
            whiteTitle="A continuous cycle, from "
            greyTitle="readiness to governance."
            headerClassName="max-w-7xl"
            splitTitleClassName="w-3/4"
            intro={<p className="text-[#00000080] max-w-4xl">{"This framework is what separates a one-off AI pilot from a durable AI capability."}</p>}
        >
            <FrameworkStages />
        </Section>
    );
}
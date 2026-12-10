import Section from "../../components/Section";
import FrameworkStages from "../../components/FrameworkStages";

export default function SectionFour() {
    return (
        <Section
            eyebrow="THE FRAMEWORK"
            whiteTitle={"The KAISPE AI "}
            greyTitle={"Adoption Framework"}
            intro={
                <p className="text-[#00000080]">
                    {"AI adoption isn't a single project — it's a continuous cycle. KAISPE's framework moves customers through five stages, each one feeding directly into the next."}
                </p>
            }
        >
            <FrameworkStages />
            <p className="mt-12 text-lg text-[#00000080]">This framework is what separates a one-off AI pilot from a durable AI capability.</p>
        </Section>
    );
}
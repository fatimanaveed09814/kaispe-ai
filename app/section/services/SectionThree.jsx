import Section from "../../components/Section";
import FrameworkStages from "../../components/FrameworkStages";

export default function SectionThree() {
    return (
        <Section eyebrow="HOW IT FITS TOGETHER" whiteTitle={`One framework, `} greyTitle={`three services.`}>
            <FrameworkStages/>
        </Section>
    );
}
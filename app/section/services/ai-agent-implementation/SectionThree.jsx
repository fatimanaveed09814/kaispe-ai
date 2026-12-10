import Section from "../../../components/Section";
import StackedList from "../../../components/StackedList";

export default function SectionThree() {
    return (
        <Section tone="inverse" eyebrow="BUILT ON" whiteTitle={`The Microsoft AI stack, `} greyTitle={`end to end.`}>
            <StackedList tone="inverse" />
        </Section>
    );
}

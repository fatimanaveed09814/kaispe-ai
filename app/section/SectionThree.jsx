import Section from "../components/Section";
import StackedList from "../components/StackedList";

export default function SectionThree() {
  return (
    <Section
      tone="inverse"
      eyebrow="WHY MICROSOFT AI"
      whiteTitle="One integrated foundation."
      greyTitle=" Not a patchwork of point tools."
      headerClassName="max-w-7xl"
      splitTitleClassName="w-3/4"
      intro={
        <>
          <p className="text-[#FFFFFF80] max-w-4xl">
            {"KAISPE builds AI agents and Copilot solutions exclusively on the Microsoft AI stack. This isn't a vendor preference—it's an adoption strategy."}
          </p>
        </>
      }
    >
      <StackedList tone="inverse"/>
    </Section>
  );
}
import Section from "../../../components/Section";
import NumberedList from "../../../components/NumberedList";

const platforms = [
    { title: "Dynamics 365 Finance and Supply Chain", description: "Copilot experiences for quoting, procurement, inventory, and finance operations — grounded in your D365 F&SCM data and pricing logic." },
    { title: "Dynamics 365 CRM", description: "Copilots that help sales and service teams surface account context, draft responses, and move opportunities forward." },
    { title: "Oracle NetSuite", description: "Conversational access to Oracle NetSuite records and workflows for teams that run their business on Oracle NetSuite." },
  ];
  
  
export default function SectionTwo() {
    return (
        <Section eyebrow="PLATFORMS" whiteTitle={`Copilot for the systems`} greyTitle={` you already run.`}>
        <NumberedList items={platforms} />
      </Section>

    );
}
import Section from "../../../components/Section";
import NumberedList from "../../../components/NumberedList";

const process = [
    { title: "Design", description: "We map readiness findings to one high-value process and define exactly what the agent will own, read, and act on." },
    { title: "Build", description: "Our team develops the agent on Copilot Studio and Azure AI Foundry, with version-controlled delivery in Azure DevOps." },
    { title: "Deploy", description: "The agent goes live inside the systems your teams already use — KAISPE SaaS applications, Dynamics 365, or your ERP." },
    { title: "Govern", description: "We monitor performance, accuracy, and risk on an ongoing basis so the agent stays aligned with policy as it scales." },
];

export default function SectionTwo() {
    return (
        <Section eyebrow="HOW WE DELIVER" whiteTitle={`From one process to `} greyTitle={`one production agent.`}>
            <NumberedList items={process} />
        </Section>
    );
}
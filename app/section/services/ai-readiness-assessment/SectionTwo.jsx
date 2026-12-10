import Section from "../../../components/Section";
import NumberedList from "../../../components/NumberedList";

const pillars = [
    { title: "Business Strategy", description: "Is there a defined business outcome AI is expected to deliver, with clear ownership and success measures?" },
    { title: "Organization and Culture", description: "Are teams prepared for AI-augmented workflows, with the skills, sponsorship, and change management to adopt them?" },
    { title: "AI Strategy and Experience", description: "Is there a prioritized roadmap of AI use cases, and what has been learned from previous pilots?" },
    { title: "Data Foundations", description: "Is the data AI will rely on accessible, governed, and organized well enough to produce reliable outcomes?" },
    { title: "AI Governance and Security", description: "Are the policies, guardrails, identity controls, and compliance reviews in place to deploy AI responsibly?" },
    { title: "Infrastructure for AI", description: "Can the current Microsoft and Azure environment support production-grade AI workloads and integrations?" },
    { title: "Model Management", description: "Is there a plan to monitor, evaluate, and update models and agents as they scale?" },
  ];
  
export default function SectionTwo() {
    return (
        <Section
            eyebrow="THE SEVEN PILLARS"
            whiteTitle={`What we `}
            greyTitle={`evaluate`}
            intro={<p className="text-[#00000080]">Skipping this assessment is the single most common reason AI initiatives underperform.</p>}
        >
            <NumberedList items={pillars} />
        </Section>
    );
}
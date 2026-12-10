import Image from "next/image";

const frameworkStages = [
    {
        icon: "/section-four-icon-one.svg",
        name: "Assess",
        description:
            "We evaluate organizational readiness across the seven pillars Microsoft identifies as critical to AI adoption success — from business strategy to model management.",
    },
    {
        icon: "/section-four-icon-two.svg",
        name: "Design",
        description:
            "We map the assessment findings to a specific, high-value use case — the business process where an AI agent or Copilot will have measurable impact.",
    },
    {
        icon: "/section-four-icon-three.svg",
        name: "Build",
        description:
            "Our team designs and develops the solution using Copilot Studio, Azure AI Foundry, and Azure DevOps, purpose-built for the customer's systems and workflows.",
    },
    {
        icon: "/section-four-icon-four.svg",
        name: "Deploy",
        description:
            "The agent or Copilot goes live inside the customer's real environment, integrated with the systems their teams already use daily.",
    },
    {
        icon: "/section-four-icon-five.svg",
        name: "Govern",
        description:
            "We help customers maintain oversight, monitor performance, and manage risk on an ongoing basis, so the solution stays secure, accurate, and aligned with policy as it scales.",
    },
];

export default function FrameworkStages({ compact = false }) {
    return (
        <div>
            <ol className="grid md:grid-cols-5 border-t border-l border-[#00000026]">
                {frameworkStages.map((stage, i) => (
                    <li
                        key={stage.name}
                        className="group border-r border-b border-[#00000026] p-6 lg:p-8 flex flex-col gap-6 transition-colors hover:bg-[#E9E9E5]"
                    >
                        <span className="font-mono text-sm text-[#00000059] ml-1">{`0${i + 1}`}</span>
                        <Image
                            src={stage.icon}
                            alt={stage.name}
                            width={30}
                            height={30}
                            className="transition-transform duration-300 group-hover:-translate-y-1"
                        />
                        <h3 className="text-2xl font-display text-[#111111]">{stage.name}</h3>
                        {!compact && <p className="text-sm text-[#00000080] leading-relaxed">{stage.description}</p>}
                    </li>
                ))}
            </ol>
        </div>
    );
}
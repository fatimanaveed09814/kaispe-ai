import { cn } from "@/lib/utils";
import Image from "next/image";

const microsoftStack = [
  { icon: "/section-three-icon-one.svg", name: "Microsoft Copilot Studio", role: "Agent design, conversational logic, actions and integrations" },
  { icon: "/section-three-icon-two.svg", name: "Azure AI Foundry", role: "Models, orchestration and enterprise-grade model management" },
  { icon: "/section-three-icon-three.svg", name: "Azure DevOps", role: "Version-controlled development, testing and deployment" },
  { icon: "/section-three-icon-four.svg", name: "Microsoft Dynamics 365", role: "The systems of record your teams already run" },
];

export default function StackedList({ tone = "default" }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden border-l border-t border-[#262626]">
      {microsoftStack.map((item) => (
        <li
          key={item.name}
          className={cn("p-8 flex flex-col gap-3 border-r border-b border-[#262626]", tone === "inverse" ? "bg-foreground" : "bg-background")}
        >
          <div className="flex items-center gap-4 bg-[#0F0F0F] rounded-lg p-2 w-fit mb-6 border border-[#3F3F3F]">
            <Image src={item.icon} alt={item.name} width={40} height={40} />
          </div>
          <span className="text-xl font-display text-white">{item.name}</span>
          <span className={cn("text-sm leading-relaxed", tone === "inverse" ? "text-[#FFFFFF66]" : "text-muted-foreground")}>
            {item.role}
          </span>
        </li>
      ))}
    </ul>
  );
}
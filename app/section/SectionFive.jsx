import Link from "next/link";
import Section from "../components/Section";
import { agents } from "../data.json";
import { ArrowUpRight } from "lucide-react";
import TryAgentBanner from "../components/TryAgentBanner";
import Image from "next/image";


function AgentCard({ agent, index }) {
    return (
      <Link
        href={`/solutions/ai-agents/${agent.slug}`}
        className="group flex min-w-0 flex-col justify-start gap-6 overflow-hidden p-8 bg-background border border-foreground/10 rounded-2xl hover:border-foreground/30 transition-colors min-h-64"
      >
        <div className="flex min-w-0 items-start justify-between gap-4">
          <span className="min-w-0 font-mono text-xs text-[#757575]">{String(index + 1).padStart(2, "0")} · {agent.function}</span>
          <ArrowUpRight className="w-5 h-5 shrink-0 text-[#1D1D1D] group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <Image src={agent.icon} alt={agent.name} width={40} height={40} className="mb-6" />
          <h3 className="text-xl font-display leading-snug break-words text-[#1D1D1D] font-medium">{agent.name}</h3>
          <p className="mt-3 text-sm text-[#505050]">{agent.fullname || agent.worksWithShort}</p>
        </div>
      </Link>
    );
}

export default function SectionFive() {
    return (
        <Section
            tone="muted"
            eyebrow="SOLUTIONS"
            whiteTitle="Task-specific agents "
            greyTitle="doing real jobs."
            splitTitleClassName="max-w-xl lg:max-w-2xl"
            introPlacement="right"
            intro={
                <p className="text-[#00000080] lg:max-w-xl">
                    {"Each KAISPE agent is built to work inside a system your team already uses, and to automate one defined business process end to end."}
                </p>
            }
        >
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {agents.slice(0, 7).map((agent, i) => (
                    <AgentCard key={agent.slug} agent={agent} index={i} />
                ))}
                <Link
                    href="/solutions/ai-agents"
                    className="group flex flex-col justify-between gap-10 p-8 bg-[#1D1D1D] text-background rounded-2xl min-h-64"
                >
                    <span className="font-mono text-xs text-[#AEAEAE]">Full Portfolio</span>
                    <span className="flex items-end justify-between gap-4">
                        <span className="text-3xl font-display text-white">View all AI agents</span>
                        <ArrowUpRight className="w-6 h-6 shrink-0 text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </span>
                </Link>
            </div>
            <div className="mt-12">
                <TryAgentBanner />
            </div>
        </Section>
    );
}

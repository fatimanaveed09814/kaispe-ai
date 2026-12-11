import Section from "../../../components/Section";
import TryAgentBanner from "../../../components/TryAgentBanner";
import { agents } from "../../../site-data";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
          <p className="mt-3 text-sm text-[#505050]">Works with { agent.fullname || agent.worksWithShort}</p>
        </div>
      </Link>
    );
}

export default function SectionFour() {
    const examples = agents.filter((a) => a.service === "ai-agent-implementation");
    return (
        <Section
            eyebrow="PROOF"
            whiteTitle={`Agents we've `}
            greyTitle={`already built`}
            intro={<p className="text-[#00000080]">Each of these agents was delivered through AI Agent Implementation.</p>}
        >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {examples.map((a, i) => (
                    <AgentCard key={a.slug} agent={a} index={i} />
                ))}
            </div>
            <div className="mt-12">
                <TryAgentBanner />
            </div>
        </Section>
    );
}
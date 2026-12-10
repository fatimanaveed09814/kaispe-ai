import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../../data.json";

const stageFor = {
    "ai-readiness-assessment": "Assess",
    "ai-agent-implementation": "Design · Build · Deploy · Govern",
    "copilot-implementation": "Design · Build · Deploy · Govern",
};

export default function SectionTwo() {
    return (
        <section className="pt-16 lg:pt-24 pb-8">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-3 gap-4">
                {services.map((s, i) => (
                    <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="group flex h-full flex-col gap-10 rounded-2xl border border-foreground/10 p-8 lg:p-10 hover:border-foreground/30 transition-colors"
                    >
                        <div className="flex min-h-14 items-start justify-between gap-4">
                            <span className="font-mono text-sm leading-snug text-[#00000059]">{`0${i + 1} · ${stageFor[s.slug]}`}</span>
                            <ArrowUpRight className="w-5 h-5 shrink-0 text-[#00000059] group-hover:text-[#111111] transition-colors" aria-hidden="true" />
                        </div>
                        <div className="flex flex-1 flex-col">
                            <h2 className="text-2xl font-medium leading-tight text-[#111111]">{s.name}</h2>
                            <p className="mt-3 text-[#00000080]">{s.tagline}</p>
                            <p className="mt-6 text-sm text-[#00000080] leading-relaxed">{s.summary}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
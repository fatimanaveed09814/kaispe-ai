import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Section from "../../../components/Section";
import TryAgentBanner from "../../../components/TryAgentBanner";
import { ArrowLink } from "../../../components/ArrowLink";
import { agents } from "../../../site-data";

const agentActionBtnClass =
    "inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm";

const faqs = [
    {
        q: "What is an AI Agent?",
        a: "An AI agent is software that uses AI to complete a defined task on your behalf — not just answer questions. It understands a request in plain language, reads from and acts on the systems involved, and carries the process through to an outcome, such as a status answer, a flagged exception, or a generated quote.",
    },
    {
        q: "What is the difference between an AI Agent and Copilot?",
        a: "A Copilot is an assistant embedded in an application that helps a person work faster inside it — summarizing, drafting, and retrieving information. An AI agent owns a specific business process end to end and can take actions within it. KAISPE builds both on the Microsoft AI stack, and many of our agents surface through Copilot experiences.",
    },
];

export default function SectionTwo() {
    return (
        <>
            <nav aria-label="Agents" className=" bg-[#0000000D] backdrop-blur-xl border-y border-[#00000026]">
                <ul className="max-w-[1400px] mx-auto flex justify-center divide-x divide-[#00000026] overflow-x-auto px-6 py-4 text-sm whitespace-nowrap lg:px-12">
                    {agents.map((agent) => (
                        <li key={agent.slug} className="shrink-0 px-8 first:pl-0">
                            <a href={`#${agent.slug}`} className="text-[#00000090] transition-colors font-sans text-sm font-medium hover:text-[#111111]">
                                {agent.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12 pt-16">
                <TryAgentBanner />
            </div>

            <Section id="faq" className="pb-12 lg:pb-16" eyebrow="THE BASICS">
                <dl className="grid md:grid-cols-2 gap-12">
                    {faqs.map((f) => (
                        <div key={f.q} className="border-t border-[#00000026] pt-8">
                            <dt className="text-2xl font-display leading-tight text-[#111111]">{f.q}</dt>
                            <dd className="mt-6 text-base leading-relaxed text-[#00000080]">{f.a}</dd>
                        </div>
                    ))}
                </dl>
            </Section>

            <section id="agents" className="scroll-mt-32 -mt-4 lg:-mt-6 pb-24 lg:pb-32">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                    {agents.map((agent, i) => (
                        <Fragment key={agent.slug}>
                            <article
                                id={agent.slug}
                                aria-labelledby={`${agent.slug}-title`}
                                className="scroll-mt-40 grid lg:grid-cols-12 gap-y-6 gap-x-6 lg:gap-x-10 py-16 lg:py-20 border-t border-[#00000026]"
                            >
                                <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
                                    <span className="font-mono text-sm text-[#00000059]">
                                        {String(i + 1).padStart(2, "0")} · {agent.function}
                                    </span>
                                    <h2
                                        id={`${agent.slug}-title`}
                                        className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] font-display tracking-tight"
                                    >
                                        {agent.name}
                                    </h2>
                                    <p className="mt-4 text-sm leading-relaxed">
                                        <span className="text-[#00000059]">Works with:</span>{" "}
                                        <span className="text-[#111111]">{agent.fullname || agent.worksWith}</span>
                                    </p>
                                </div>
                                <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
                                    <p className="text-base leading-relaxed text-[#00000080] lg:pt-6">{agent.summary}</p>
                                </div>
                                <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end">
                                    {agent.buttonName && agent.websitelink ? (
                                        <a
                                            href={agent.websitelink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`group ${agentActionBtnClass} bg-[#111111] text-white transition-colors hover:bg-[#111111]/90`}
                                        >
                                            {`Visit ${agent.buttonName}`}
                                            <ArrowRight
                                                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    ) : null}
                                </div>
                                <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-end">
                                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                                        <ArrowLink
                                            href={`/solutions/ai-agents/${agent.slug}`}
                                            variant="outline"
                                            className={agentActionBtnClass}
                                        >
                                            {`Learn More`}
                                        </ArrowLink>
                                        <ArrowLink
                                            href={`/solutions/try-an-agent?agent=${agent.slug}`}
                                            className={agentActionBtnClass}
                                        >
                                            {`Try ${agent.name}`}
                                        </ArrowLink>
                                    </div>
                                </div>
                            </article>
                            {(i + 1) % 3 === 0 && i < agents.length - 1 && (
                                <div className="pb-16">
                                    <TryAgentBanner />
                                </div>
                            )}
                        </Fragment>
                    ))}
                </div>
            </section>
        </>
    );
}
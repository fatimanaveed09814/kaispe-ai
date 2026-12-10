import Section from "../../../components/Section";

export default function SectionTwo({ agent }) {
    return (
        <Section
            eyebrow="OVERVIEW"
            whiteTitle={`What `}
            greyTitle={`${agent.name} Does`}
            headerClassName="mb-10 lg:mb-12"
        >
            <div className="grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground">
                    {agent.whatItDoes.map((p) => (
                        <p key={p.slice(0, 24)} className="text-[#00000080]">{p}</p>
                    ))}
                </div>
                <aside className="lg:col-span-4 rounded-2xl border border-[#00000026] p-8 h-fit">
                    <h3 className="font-mono text-xs text-[#00000059] uppercase">Built into</h3>
                    <p className="mt-4 text-xl font-display leading-snug text-[#111111]">
                        {agent.websitelink ? (
                            <a
                                href={agent.websitelink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-2 hover:underline"
                            >
                                {agent.fullname || agent.builtInto}
                            </a>
                        ) : (
                            agent.fullname || agent.builtInto
                        )}
                    </p>
                </aside>
            </div>
        </Section>
    );
}
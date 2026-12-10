const agents = [
    { slug: "mydeliverymate", name: "MyDeliveryMate", function: "Delivery Management" },
    { slug: "myapagent", name: "MyAPAgent", function: "Accounts Payable" },
    { slug: "myprocurebot", name: "MyProcureBot", function: "Procurement" },
    { slug: "hayan", name: "Hayan", function: "Care Services" },
    { slug: "kspquotenexus", name: "KSPQuoteNexus", function: "Sales Quoting" },
    { slug: "airesearchpubguard", name: "AIResearchPubGuard", function: "Secure Research" },
    { slug: "myinventorysearch", name: "MyInventorySearch", function: "Inventory Search" },
];

export default function SectionOneMarquee() {
    return (
        <section className="bg-white overflow-hidden py-4" aria-hidden="true">
            <div className="flex gap-16 marquee whitespace-nowrap w-max">
                {[0, 1].map((i) => (
                    <div key={i} className="flex gap-16">
                        {agents.map((agent) => (
                            <span key={`${agent.slug}-${i}`} className="flex items-baseline gap-3">
                                <span className="font-display text-2xl font-medium lg:text-2xl">{agent.name}</span>
                                <span className="font-mono text-xs text-muted-foreground uppercase">{agent.function}</span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}
import Section from "../../components/Section";
import NumberedList from "../../components/NumberedList";
import StackedList from "../../components/StackedList";

const whyMicrosoft = [
    { title: "Inherited security and compliance", description: "Microsoft's enterprise-grade security, identity, and compliance controls extend to every agent we build — rather than requiring a separate governance layer for every disconnected AI tool." },
    { title: "Integration with what customers already run", description: "Most enterprise customers already operate inside the Microsoft ecosystem — Dynamics 365, Microsoft 365, Azure. Building AI natively on that foundation means faster deployment and fewer integration failures." },
    { title: "One throat to choke, one roadmap to follow", description: "A single-vendor AI stack means one enterprise support structure, one long-term product roadmap, and no finger-pointing between disconnected vendors when something breaks." },
    { title: "Built for scale, not just pilots", description: "Azure AI Foundry and Copilot Studio are designed for production-grade, enterprise-scale AI — not just proof-of-concept demos that never make it to deployment." },
  ];
  
export default function SectionThree() {
    return (
        <Section
            tone="inverse"
            eyebrow="WHY MICROSOFT AI"
            whiteTitle={"Why We Build Exclusively "}
            greyTitle={" on Microsoft AI"}
            intro={
                <>
                    <p className="text-[#FFFFFF73]">
                        {"Enterprise AI adoption works best on a single, integrated foundation — not a patchwork of point tools bolted together after the fact. That's why KAISPE builds AI agents and Copilot solutions exclusively on the Microsoft AI stack: Microsoft Copilot Studio, Azure AI Foundry, Azure DevOps, and Microsoft Dynamics 365."}
                    </p>
                    <p className="text-[#FFFFFF73] font-display">{"This isn't a vendor preference. It's an adoption strategy."}</p>
                </>
            }
        >
            <StackedList tone="inverse" />
            {/* <div className="mt-16">
                <NumberedList items={whyMicrosoft} tone="inverse" />
            </div> */}
            <p className="mt-12 max-w-3xl text-lg leading-relaxed text-[#FFFFFF73]">
                {"A Microsoft-first AI strategy gives customers a foundation they can build on for years, not a collection of tools they'll need to replace in eighteen months."}
            </p>
        </Section>
    );
}
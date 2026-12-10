import Section from "../components/Section";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
    {
        slug: "ai-readiness-assessment",
        name: "AI Readiness Assessment",
        tagline: "Know where you stand before you build",
        summary:
            "An honest, structured picture of your organization's AI readiness, evaluated across the seven pillars Microsoft recommends for successful AI adoption.",
    },
    {
        slug: "ai-agent-implementation",
        name: "AI Agent Implementation",
        tagline: "Custom B2B agents, built to run real business processes",
        summary:
            "We design, develop, and deploy task-specific AI agents with Copilot Studio, Azure AI Foundry, and Azure DevOps, engineered around the process you need automated.",
    },
    {
        slug: "copilot-implementation",
        name: "Copilot Implementation",
        tagline: "Custom Copilot for the ERP and CRM systems you already run",
        summary:
            "Copilot experiences tailored to your configuration of Microsoft Dynamics 365 Finance and Supply Chain, Microsoft Dynamics 365 CRM, or Oracle NetSuite.",
    },
];

export default function SectionSix() {
    return (
        <Section
            eyebrow="SERVICES"
            whiteTitle="From assessment "
            greyTitle="to production."
            splitTitleClassName="w-3/4"
            headerTitleColClassName="lg:col-span-4"
            headerIntroColClassName="lg:col-span-8 lg:col-start-5"
            introPlacement="right"
            headerGridAlign="start"
            intro={<>
            <ul className="border-t border-[#00000026]">
                {services.map((service, i) => (
                    <li key={service.slug} className="border-b border-[#00000026]">
                        <Link
                            href={`/services/${service.slug}`}
                            className="group grid md:grid-cols-12 gap-4 md:gap-8 py-10 items-start"
                        >
                            <span className="md:col-span-1 font-mono text-sm text-[#00000026]">{`0${i + 1}`}</span>
                            <span className="md:col-span-4 text-xl font-display font-medium group-hover:underline underline-offset-4 text-[#111111]">
                                {service.name}
                            </span>
                            <span className="md:col-span-6 text-sm text-[#00000080] leading-relaxed">{service.summary}</span>
                            <ArrowRight className="hidden md:block md:col-span-1 justify-self-end w-6 h-6 text-[#111111] group-hover:text-foreground transition-colors" aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
            </>}
        >
        </Section>
    );
}
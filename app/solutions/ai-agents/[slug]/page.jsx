
import Header from "../../../section/Header";
import Footer from "../../../section/Footer";
import SectionOne from "../../../section/solutions/slug-ai-agents/SectionOne";
import SectionTwo from "../../../section/solutions/slug-ai-agents/SectionTwo";
import SectionThree from "../../../section/solutions/slug-ai-agents/SectionThree";
import SectionFour from "../../../section/solutions/slug-ai-agents/SectionFour";
import SectionFive from "../../../section/solutions/slug-ai-agents/SectionFive";
import FooterCTA from "../../../section/FooterCTA";
import { agents } from "../../../data.json";
import { notFound } from "next/navigation";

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
            "Copilot experiences tailored to your configuration of Dynamics 365 Finance and Supply Chain, Dynamics 365 CRM, or Oracle NetSuite.",
    },
];

const intentFor = { "ai-agent-implementation": "agent", "copilot-implementation": "copilot", "ai-readiness-assessment": "assessment" };


export function getAgent(slug) {
    return agents.find((a) => a.slug === slug);
}

export function getService(slug) {
    return services.find((s) => s.slug === slug);
}

export function generateStaticParams() {
    return agents.map((agent) => ({ slug: agent.slug }));
}

export function generateServiceStaticParams() {
    return services.map((service) => ({ slug: service.slug }));
  }

export default async function AiAgentPage({ params }) {
    const { slug } = await params;
    const agent = getAgent(slug);
    if (!agent) notFound();
    const service = getService(agent.service);
    const tryHref = `/solutions/try-an-agent?agent=${agent.slug}`;
    return (
        <>
            {/* <Header /> */}
            <SectionOne agent={agent} service={service} tryHref={tryHref} />
            <SectionTwo agent={agent} />
            <SectionThree agent={agent} />
            <SectionFive agent={agent} />
            <SectionFour agent={agent} tryHref={tryHref} />
            <FooterCTA
                className="pt-16 lg:pt-24"
                whiteTitle={`Want this running with your `}
                greyTitle={`${agent.worksWithShort} environment.`}
                description={`${agent.name} is one example of what KAISPE builds through ${service.name} — custom solutions designed, developed, and deployed for the systems you already run.`}
                href={`/contact-us?intent=${intentFor[service.slug]}`}
                label={`Contact Us `}
                secondary={{ href: `/services/${service.slug}`, label: `Explore this Agent` }}
            />
            <Footer />
        </>
    );
}
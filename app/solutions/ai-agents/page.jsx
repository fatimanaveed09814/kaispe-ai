import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/solutions/ai-agents/SectionOne";
import SectionTwo from "../../section/solutions/ai-agents/SectionTwo";
import FooterCTA from "../../section/FooterCTA";

export const metadata = {
    title: "AI Agents for Business Automation | KAISPE Agentic AI Solutions",
    description:
        "Explore KAISPE's portfolio of task-specific AI agents — built on Microsoft AI to automate delivery, finance, procurement, sales, and inventory workflows.",

};

export default function AiAgents() {
    return (
        <>
            <Header />
            <SectionOne />
            <SectionTwo />
            <FooterCTA
                whiteTitle="Have a process that should be "
                greyTitle="an agent."
                description="If a workflow in your business runs on repetitive lookups, approvals, or coordination, there's a good chance it can be automated the way these agents are."
                href="/contact-us?intent=agent"
                label="Talk to Us About AI Agent Implementation"
                secondary={{ href: "/services/ai-agent-implementation", label: "About the service" }}
            />
            <Footer />
        </>
    );
}
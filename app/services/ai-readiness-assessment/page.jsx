import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/services/ai-readiness-assessment/SectionOne";
import SectionTwo from "../../section/services/ai-readiness-assessment/SectionTwo";
import SectionThree from "../../section/services/ai-readiness-assessment/SectionThree";
import FooterCTA from "../../section/FooterCTA";

export const metadata = {
    title: "AI Readiness Assessment | KAISPE",
    description:
      "KAISPE designs, builds, and deploys custom B2B AI agents with Copilot Studio, Azure AI Foundry, and Azure DevOps — engineered around the business process you need automated.",
  };

export default function AiReadinessAssessment() {
    return (
        <>
        <Header />
        <SectionOne />
        <SectionTwo />
        <SectionThree />
        <FooterCTA
        className="pt-16 lg:pt-24"
        whiteTitle="Ready to see "
        greyTitle="where your organization stands."
        description="Every successful AI deployment starts with an honest picture of readiness. Let's find yours."
        href="/contact-us?intent=assessment"
        label="Book a Readiness Assessment"
        secondary={{ href: "/services/ai-agent-implementation", label: "Next: AI Agent Implementation" }}
      />
        <Footer />
        </>
    );
}
import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/services/ai-agent-implementation/SectionOne";
import SectionTwo from "../../section/services/ai-agent-implementation/SectionTwo";
import SectionThree from "../../section/services/ai-agent-implementation/SectionThree";
import SectionFour from "../../section/services/ai-agent-implementation/SectionFour";
import FooterCTA from "../../section/FooterCTA";

export default function AiAgentImplementation() {
    return (
        <>
        <Header />
        <SectionOne />
        <SectionTwo />
        <SectionThree />
        <SectionFour />
        <FooterCTA
        whiteTitle="Have a process that "
        greyTitle="should be an agent."
        description="Tell us about the workflow. We'll tell you honestly whether an agent is the right answer."
        href="/contact-us?intent=agent"
        label="Talk to Us About AI Agent Implementation"
      />
        <Footer />
        </>
    );
}
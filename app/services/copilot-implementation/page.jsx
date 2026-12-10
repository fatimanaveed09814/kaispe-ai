import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/services/copilot-implementation/SectionOne";
import SectionTwo from "../../section/services/copilot-implementation/SectionTwo";
import SectionThree from "../../section/services/copilot-implementation/SectionThree";
import FooterCTA from "../../section/FooterCTA";

export default function CopilotImplementation() {
    return (
        <>
            <Header />
            <SectionOne />
            <SectionTwo />
            <SectionThree />
            <FooterCTA
                className="pt-16 lg:pt-24"
                whiteTitle="Make Copilot fit how your "
                greyTitle="business actually works."
                description="Tell us which system you run and which process slows your team down."
                href="/contact-us?intent=copilot"
                label="Talk to Us About Copilot Implementation"
            />
            <Footer />
        </>
    );
}
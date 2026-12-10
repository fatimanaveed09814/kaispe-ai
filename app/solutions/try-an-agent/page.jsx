import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/solutions/try-an-agent/SectionOne";
import SectionTwo from "../../section/solutions/try-an-agent/SectionTwo";
import FooterCTA from "../../section/FooterCTA";

export const metadata = {
    title: "Try an AI Agent — Live Demo | KAISPE",
    description:
        "Talk to a live, sandboxed KAISPE AI agent. Try MyDeliveryMate, MyAPAgent, MyProcureBot, MySalesQuoteNexus and more on sample data — no setup required.",
    alternates: { canonical: "/solutions/try-an-agent" },
};

export default function TryAnAgent() {
    return (
        <>
            <Header />
            <SectionOne />
            <SectionTwo />
            <FooterCTA
                whiteTitle="Want an agent like "
                greyTitle="this for your process."
                description="Every agent in this demo was delivered through KAISPE AI Agent Implementation."
                href="/contact-us?intent=agent"
                label="Talk to Us About AI Agent Implementation"
            />
            <Footer />
        </>
    );
}
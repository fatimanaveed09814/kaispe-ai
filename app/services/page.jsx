import Header from "../section/Header";
import Footer from "../section/Footer";
import SectionOne from "../section/services/SectionOne";
import SectionTwo from "../section/services/SectionTwo";
import SectionThree from "../section/services/SectionThree";
import FooterCTA from "../section/FooterCTA";

export default function ServicesPage() {
    return (
        <>
            <Header />
            <SectionOne />
            <SectionTwo />
            <SectionThree />
            <FooterCTA
                whiteTitle="Not sure "
                greyTitle="where to start."
                description="Most customers begin with an AI Readiness Assessment. It shapes everything we design afterward."
                href="/services/ai-readiness-assessment"
                label="See How We Assess Readiness"
                secondary={{ href: "/contact-us", label: "Contact us" }}
            />
            <Footer />
        </>
    );
}
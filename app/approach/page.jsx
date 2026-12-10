import Header from "../section/Header";
import Footer from "../section/Footer";
import SectionOne from "../section/approach/SectionOne";
import SectionTwo from "../section/approach/SectionTwo";
import SectionThree from "../section/approach/SectionThree";
import SectionFour from "../section/approach/SectionFour";
import SectionFive from "../section/approach/SectionFive";
import FooterCTA from "../section/FooterCTA";

export const metadata = {
    title: "AI Adoption Strategy Built on Microsoft AI | KAISPE Approach",
    description:
        "KAISPE helps enterprises adopt AI the right way — with a Microsoft-first strategy, structured readiness assessment, and a governed path from pilot to production.",
};

export default function Approach() {
    return (
        <>
        <Header />
        <SectionOne />
        <SectionTwo />
        <SectionThree />
        <SectionFour />
        <SectionFive />
        <FooterCTA
        className="pt-16 lg:pt-24"
        whiteTitle="Ready to see where your"
        greyTitle=" organization stands."
        description="Every successful AI deployment starts with an honest picture of readiness. Let's find yours."
        href="/services/ai-readiness-assessment"
        label="See How We Assess Readiness"
      />
        <Footer />
        </>
    );
}
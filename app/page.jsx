import Header from "./section/Header";
import Footer from "./section/Footer";
import SectionOne from "./section/SectionOne";
import SectionOneMarquee from "./section/SectionOneMarquee";
import SectionTwo from "./section/SectionTwo";
import SectionThree from "./section/SectionThree";
import SectionFour from "./section/SectionFour";
import SectionFive from "./section/SectionFive";
import SectionSix from "./section/SectionSix";
import FooterCTA from "./section/FooterCTA";

export default function Home() {
  return (
    <>
      <Header />
      <SectionOne />
      <SectionOneMarquee />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <FooterCTA
        whiteTitle="Ready to see where your "
        greyTitle="organization stands."
        description={"Every successful AI deployment starts with an honest picture of readiness. Let's find yours."}
        href={"/services/ai-readiness-assessment"}
        label={"See How We Assess Readiness"}
        secondary={{ href: "/contact-us", label: "Contact us" }}
      />
      <Footer />
    </>
  );
}
import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/insights/events/SectionOne";
import SectionTwo from "../../section/insights/events/SectionTwo";
import SectionThree from "../../section/insights/events/SectionThree";
import SectionFour from "../../section/insights/videos/SectionFour";

export default function Events() {
    return (
        <>
            <Header />
            <SectionOne />
            <SectionTwo />
            <SectionThree />
            <SectionFour />
            <Footer />
        </>
    );
}
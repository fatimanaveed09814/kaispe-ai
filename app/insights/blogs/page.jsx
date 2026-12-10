import { Suspense } from "react";
import Header from "../../section/Header";
import Footer from "../../section/Footer";
import SectionOne from "../../section/insights/blogs/SectionOne";
import BlogsSectionTwoLoader from "../../section/insights/blogs/BlogsSectionTwoLoader";
import SectionThree from "../../section/insights/blogs/SectionThree";

export default function BlogsPage() {
    return (
        <>
            <Header />
            <SectionOne />
            <Suspense fallback={null}>
                <BlogsSectionTwoLoader />
            </Suspense>
            <SectionThree />
            <Footer />
        </>
    );
}
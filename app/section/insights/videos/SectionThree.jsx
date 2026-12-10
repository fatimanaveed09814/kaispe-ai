import { ArrowLink } from "../../../components/ArrowLink";
import { Eyebrow } from "../../../components/Eyebrow";

export default function SectionThree() {
    return (
        <section className="bg-white relative py-24 lg:py-32 scroll-mt-24 bg-secondary">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 lg:items-end">
                    <div className="min-w-0 w-full lg:col-span-7">
                        <div className="mb-6">
                            <Eyebrow>STAY IN THE LOOP</Eyebrow>
                        </div>
                        <h1 className="w-full max-w-none text-3xl lg:text-6xl font-display tracking-tight leading-[1.05]">
                            <span className="text-[#1D1D1D] font-semibold">New perspectives,</span>{" "}
                            <span className="text-[#B8B8B6] font-semibold">without the noise.</span>
                        </h1>
                    </div>
                    <div className="min-w-0 lg:col-span-5 flex lg:justify-end">
                        <ArrowLink href="/contact-us">Talk to an AI Specialist</ArrowLink>
                    </div>
                </div>
            </div>
        </section>
    );
}
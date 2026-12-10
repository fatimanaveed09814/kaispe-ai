import { Eyebrow } from "../../../components/Eyebrow";
import InsightsEmailRequest from "@/components/InsightsEmailRequest";

export default function SectionFour() {
    return (
        <section className="relative py-24 lg:py-32 scroll-mt-24 bg-secondary">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 lg:items-end">
                    <div className="min-w-0 max-w-2xl lg:col-start-1">
                        <div className="mb-6">
                            <Eyebrow>REQUEST SESSION</Eyebrow>
                        </div>
                        <h1 className="text-3xl lg:text-6xl font-display tracking-tight leading-[1] text-balance">
                            <span className="block text-[#1D1D1D] font-semibold">Want a private session </span>
                            <span className="block text-[#B8B8B6] font-semibold">for your team.</span>
                        </h1>
                    </div>
                    <div className="min-w-0 lg:col-start-2">
                        <InsightsEmailRequest footerNote="Occasional perspectives from KAISPE. No noise, and no sharing your inbox." />
                    </div>
                </div>
            </div>
        </section>
    );
}
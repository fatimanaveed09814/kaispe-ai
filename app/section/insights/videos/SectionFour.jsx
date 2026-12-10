import { ArrowRight } from "lucide-react";
import { Eyebrow } from "../../../components/Eyebrow";
import { ArrowLink } from "../../../components/ArrowLink";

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
                        <div className="border-t border-b border-foreground/10 pt-8 pb-6 md:grid md:grid-cols-12 md:gap-8 md:items-center">
                            <div className="min-w-0 md:col-span-11">
                                <p className="mt-2 text-sm font-mono uppercase tracking-wide text-[#00000075]">Email</p>
                                <div className="mt-4 flex min-w-0 items-center justify-between gap-4">
                                    <p className="min-w-0 flex-1 text-xl text-[#B5B5B5] break-all">
                                        jane.bekham@kaispe.com
                                    </p>
                                    <span
                                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white md:hidden"
                                        aria-hidden="true"
                                    >
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                </div>
                            </div>
                            <div className="hidden md:flex md:col-span-1 md:justify-end">
                                <span
                                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D1D1D] text-white"
                                    aria-hidden="true"
                                >
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </div>
                        </div>
                        <p className="mt-4 text-sm text-[#616161E5]">Occasional perspectives from KAISPE. No noise, and no sharing your inbox.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
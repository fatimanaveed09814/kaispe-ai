import Image from "next/image";
import { ArrowLink } from "../components/ArrowLink";
import sectionOneImage from "../../public/section-one-main-image.png";

const dataBarHeights = [38, 56, 43, 72, 62, 91, 78, 100];

function SectionOneHeroVisual() {
    return (
        <div className="hero-visual relative mx-auto aspect-square w-full max-w-[min(100%,920px)] lg:mx-0 lg:max-w-[980px]" aria-hidden="true">
            <div className="absolute inset-[3%] animate-[spin_35s_linear_infinite] rounded-full border border-dashed border-white/15" />
            <div className="absolute inset-[12%] animate-[spin_24s_linear_infinite_reverse] rounded-full border border-white/10">
                <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_white]" />
            </div>
            <div className="hero-orb absolute inset-[16%] overflow-hidden rounded-full">
                <Image
                    src={sectionOneImage}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 980px"
                    priority
                />
                <div className="scan-line absolute inset-x-0 top-0 h-px bg-white/80 shadow-[0_0_18px_white]" />
            </div>
            <div className="absolute left-[1%] top-[22%] rounded-2xl border border-white/15 bg-black/50 px-5 py-4 backdrop-blur-xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">System status</p>
                <p className="mt-1.5 flex items-center gap-2.5 text-[13px] font-semibold text-white">
                    <span className="size-2 rounded-full bg-white" />
                    Production ready
                </p>
            </div>
            <div className="absolute bottom-[12%] right-[1%] w-44 rounded-2xl border border-white/15 bg-black/50 p-5 backdrop-blur-xl">
                <div className="flex h-9 items-end gap-1.5">
                    {dataBarHeights.map((height, i) => (
                        <span
                            key={i}
                            className="data-bar flex-1 rounded-full bg-white/70"
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
                <p className="mt-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">Governed / 98.6</p>
            </div>
        </div>
    );
}

export default function SectionOne() {
    return (
        <section className="relative overflow-hidden bg-[#050505] text-white lg:min-h-screen">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="absolute inset-0 bg-[#050505] bg-[size:8.33%_100%]" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 lg:px-10 pt-36 pb-10 lg:pt-44 lg:pb-14">
                <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1.15fr)] lg:gap-10 xl:gap-12">
                    <div>
                        <div className="mb-8 animate-in fade-in slide-in-from-bottom-2 duration-700 inline-flex items-center gap-3 bg-[#FFFFFF0F] border border-[#FFFFFF26] rounded-full px-5 py-2.5 w-fit">
                            <span
                                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF26]"
                                aria-hidden="true"
                            >
                                <span className="h-2 w-2 rounded-full bg-white" />
                            </span>
                            <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white">
                                Agentic AI, built exclusively on Microsoft AI
                            </span>
                        </div>

                        <h1 className="text-[clamp(2.625rem,4.95vw,4.5rem)] font-display font-semibold leading-[1.2] tracking-tight max-w-6xl overflow-visible animate-in fade-in slide-in-from-bottom-4 duration-1000 text-white">
                            AI agents that run the business,
                            <span className="hero-headline-gradient block w-fit max-w-full pb-[0.12em] text-transparent">
                                not just the demo.
                            </span>
                        </h1>

                        <div className="mt-12 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-1000">
                            <p className="text-xl lg:text-xl text-[#FFFFFF8C] leading-relaxed max-w-3xl">
                                KAISPE helps enterprises move from AI experimentation to governed, production-grade agents —
                                starting with readiness, built on one trusted Microsoft foundation.
                            </p>
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <ArrowLink href="/approach" className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">
                                    Explore our approach
                                </ArrowLink>
                                <ArrowLink
                                    href="/solutions/try-an-agent"
                                    className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]"
                                >
                                    Try an Agent
                                </ArrowLink>
                            </div>
                        </div>
                    </div>

                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150 -mt-2 lg:-mt-10 lg:w-full lg:justify-self-start lg:ml-6 xl:-mt-12 xl:ml-10">
                        <SectionOneHeroVisual />
                    </div>
                </div>
            </div>
        </section>
    );
}
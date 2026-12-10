import { ArrowRight } from "lucide-react";
import { Eyebrow } from "../../components/Eyebrow";

const whatHappensNext = [
    {
        name: "Discover",
        description: "A focused conversation about your goals, systems, and current AI maturity.",
    },
    {
        name: "Design",
        description: "We identify the highest-value starting point and recommend a practical path forward.",
    },
    {
        name: "Activate",
        description: "Your roadmap moves into assessment, design, or implementation with clear outcomes.",
    },
];

export default function SectionThree() {
    return (
        <section className="relative py-24 lg:py-32 scroll-mt-24">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 lg:items-start">
                    <div className="min-w-0 max-w-2xl lg:col-start-1">
                        <div className="mb-6">
                            <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>
                        </div>
                        <h1 className="text-3xl lg:text-6xl font-display tracking-tight leading-[1] text-balance">
                            <span className="block text-[#1D1D1D] font-semibold">A clear path from </span>
                            <span className="block text-[#B8B8B6] font-semibold">conversation to value.</span>
                        </h1>
                    </div>
                    <div className="min-w-0 lg:col-start-2">
                        <ol className="grid md:grid-cols-3 border-t border-l border-foreground/10">
                            {whatHappensNext.map((stage, i) => (
                                <li key={stage.name} className="border-r border-b border-foreground/10 p-6 lg:p-8 flex flex-col gap-6 hover:bg-[#F3F3EF] transition-colors">
                                    <span className="font-mono text-xs text-muted-foreground">{`0${i + 1}`}</span>
                                    <h3 className="text-3xl font-display">{stage.name}</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{stage.description}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}
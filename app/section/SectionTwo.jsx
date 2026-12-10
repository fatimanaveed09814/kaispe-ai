import Section from "../components/Section";
import { ArrowLink } from "../components/ArrowLink";
import Image from "next/image";
import { ensureFullStop } from "@/lib/utils";

const blockers = [
    {
        icon: "/section-two-icon-one.svg", label: "No clear AI strategy", text: "Pilots get built without a defined business outcome, so they stay pilots."
    },
    { icon: "/section-two-icon-two.svg", label: "Weak data foundations", text: "AI is only as reliable as the data it draws from." },
    { icon: "/section-two-icon-three.svg", label: "Missing governance", text: "Initiatives stall in compliance review — or launch without oversight." },
    { icon: "/section-two-icon-four.svg", label: "Tool sprawl", text: "Point solutions from many vendors create integration debt." },
];

export default function SectionTwo() {
    return (
        <Section
            eyebrow="WHY AI ADOPTION STALLS"
            whiteTitle="Most AI initiatives don't fail because the "
            greyTitle="technology isn't ready"
            headerClassName="max-w-7xl"
            splitTitleClassName="w-3/4"
            intro={
                <p className="max-w-4xl text-[#00000080]">
                    {"They fail because the organization isn't. The most common blockers aren't technical — they're structural."}
                </p>
            }
        >
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {blockers.map((b) => (
                    <li key={b.label} className="border-t border-[#B8B8B6] pt-6">
                        <Image src={b.icon} alt={b.label} width={40} height={40} className="mb-6" />
                        <h3 className="text-xl font-display mb-2 text-[#111111] font-semibold">{ensureFullStop(b.label)}</h3>
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed text-[#757575]">{b.text}</p>
                    </li>
                ))}
            </ul>
            <div className="mt-16">
                <ArrowLink href="/approach" variant="text" className="text-[#111111]">
                    See how our approach addresses each blocker
                </ArrowLink>
            </div>
        </Section>
    );
}
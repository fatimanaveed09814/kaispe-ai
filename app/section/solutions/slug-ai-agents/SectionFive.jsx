import Section from "../../../components/Section";
import { Check } from "lucide-react";
import { ensureFullStop } from "@/lib/utils";

export default function SectionFive({ agent }) {
    return (
        <Section eyebrow="CAPABILITIES" whiteTitle={`Key `} greyTitle={`Capabilities`}>
            <ul className="border-t border-[#00000026]">
                {agent.capabilities.map((c) => (
                    <li key={c.title} className="grid md:grid-cols-12 gap-4 py-8 border-b border-b-[#00000026]">
                        <span className="md:col-span-1">
                            <Check className="w-5 h-5 text-[#00000059]" aria-hidden="true" />
                        </span>
                        <h3 className="md:col-span-4 text-xl font-medium text-[#111111]">{ensureFullStop(c.title)}</h3>
                        <p className="md:col-span-7 text-[#00000080] leading-relaxed">{c.description}</p>
                    </li>
                ))}
            </ul>
        </Section>
    );
}